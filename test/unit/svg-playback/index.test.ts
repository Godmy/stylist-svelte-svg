import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createSvgPlayback } from '$stylist/svg/function/create/svg-playback';
import type { ContractSvgPlayback } from '$stylist/svg/interface/contract/svg-playback';
import type { SvgTimelineTrack } from '$stylist/svg/type/object/svg-timeline-track';

let now = 0;
let callbacks: FrameRequestCallback[] = [];
let media: {
	matches: boolean;
	addEventListener: ReturnType<typeof vi.fn>;
	removeEventListener: ReturnType<typeof vi.fn>;
};
let playback: ContractSvgPlayback | undefined;
let animations: {
	currentTime: number;
	pause: ReturnType<typeof vi.fn>;
	cancel: ReturnType<typeof vi.fn>;
}[];
const tracks: SvgTimelineTrack[] = [
	{ selector: '[data-piece="a"]', duration: 500, keyframes: [{ opacity: 0 }, { opacity: 1 }] },
	{
		selector: '[data-piece="b"]',
		at: 500,
		duration: 500,
		keyframes: [{ transform: 'rotate(30deg)' }, { transform: 'rotate(0deg)' }]
	}
];

function advance(milliseconds: number) {
	now += milliseconds;
	const pending = callbacks;
	callbacks = [];
	for (const callback of pending) callback(now);
}

function create(options = {}) {
	const host = document.createElement('div');
	host.innerHTML = '<svg><polygon data-piece="a"/><polygon data-piece="b"/></svg>';
	const svg = host.querySelector('svg')!;
	playback = createSvgPlayback(svg, {
		svg: '',
		tracks,
		duration: 1000,
		startWhenVisible: false,
		...options
	});
	return playback;
}

beforeEach(() => {
	now = 0;
	callbacks = [];
	animations = [];
	media = { matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() };
	vi.stubGlobal(
		'requestAnimationFrame',
		vi.fn((callback: FrameRequestCallback) => {
			callbacks.push(callback);
			return callbacks.length;
		})
	);
	vi.stubGlobal(
		'cancelAnimationFrame',
		vi.fn(() => {
			callbacks = [];
		})
	);
	vi.spyOn(performance, 'now').mockImplementation(() => now);
	vi.spyOn(window, 'matchMedia').mockReturnValue(media as unknown as MediaQueryList);
	vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
	Object.defineProperty(Element.prototype, 'animate', {
		configurable: true,
		value: vi.fn(() => {
			const animation = { currentTime: 0, pause: vi.fn(), cancel: vi.fn() };
			animations.push(animation);
			return animation;
		})
	});
});

afterEach(() => {
	playback?.destroy();
	playback = undefined;
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
	Reflect.deleteProperty(Element.prototype, 'animate');
});

describe('SVG playback transport', () => {
	it('seeks all paused tracks with the same clock and clamps its bounds', () => {
		const controller = create();
		controller.seek(750);
		expect(animations.map((a) => a.currentTime)).toEqual([750, 750]);
		expect(animations.every((a) => a.pause.mock.calls.length === 1)).toBe(true);
		controller.seek(-10);
		expect(controller.snapshot.time).toBe(0);
		controller.seek(2000);
		expect(controller.snapshot.finished).toBe(true);
		controller.seek(Number.NaN);
		expect(controller.snapshot.time).toBe(1000);
	});

	it('stops exactly at a checkpoint, then resumes to the next one', () => {
		const controller = create();
		controller.playTo(400);
		advance(500);
		expect(controller.snapshot.time).toBe(400);
		expect(controller.snapshot.playing).toBe(false);
		controller.playTo(1000);
		advance(900);
		expect(controller.snapshot.time).toBe(1000);
		expect(controller.snapshot.finished).toBe(true);
	});

	it('suspends offscreen and in a hidden tab without counting background time', () => {
		const controller = create({ autoplay: true });
		advance(200);
		controller.setVisible(false);
		advance(4000);
		expect(controller.snapshot.time).toBe(200);
		controller.setVisible(true);
		advance(100);
		expect(controller.snapshot.time).toBe(300);
		vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
		document.dispatchEvent(new Event('visibilitychange'));
		advance(3000);
		expect(controller.snapshot.time).toBe(300);
		vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
		document.dispatchEvent(new Event('visibilitychange'));
		advance(100);
		expect(controller.snapshot.time).toBe(400);
	});

	it('shows the final frame for reduced motion, including preference changes', () => {
		media.matches = true;
		const controller = create({ autoplay: true });
		expect(controller.snapshot).toMatchObject({ time: 1000, playing: false, reducedMotion: true });
		controller.replay();
		expect(controller.snapshot.time).toBe(1000);
		media.matches = false;
		media.addEventListener.mock.calls[0][1]();
		controller.replay();
		advance(200);
		media.matches = true;
		media.addEventListener.mock.calls[0][1]();
		expect(controller.snapshot.time).toBe(1000);
		expect(callbacks).toHaveLength(0);
	});

	it('cancels tracks and listeners on disposal and keeps SSR geometry as fallback', () => {
		const controller = create({ autoplay: true });
		controller.destroy();
		expect(animations.every((a) => a.cancel.mock.calls.length === 1)).toBe(true);
		expect(media.removeEventListener).toHaveBeenCalledWith('change', expect.any(Function));
		expect(callbacks).toHaveLength(0);
	});

	it('falls back to the complete static SVG when a track selector is invalid', () => {
		const onerror = vi.fn();
		const controller = create({
			tracks: [...tracks, { ...tracks[0], selector: '[missing]' }],
			onerror
		});
		expect(controller.snapshot).toMatchObject({ available: false, time: 1000, playing: false });
		expect(onerror).toHaveBeenCalledOnce();
		expect(animations.every((a) => a.cancel.mock.calls.length === 1)).toBe(true);
	});

	it('replays a completed clip and loops only when requested', () => {
		const controller = create({ autoplay: true, loop: true });
		advance(1200);
		expect(controller.snapshot.time).toBe(200);
		expect(controller.snapshot.playing).toBe(true);
		controller.pause();
		advance(200);
		expect(controller.snapshot.time).toBe(200);
		controller.replay();
		expect(controller.snapshot.time).toBe(0);
		controller.playTo(1000);
		advance(1200);
		expect(controller.snapshot.time).toBe(1000);
		expect(controller.snapshot.playing).toBe(false);
	});

	it('restores original transform styles once when several tracks share one element', () => {
		const host = document.createElement('div');
		host.innerHTML =
			'<svg><polygon data-piece="a" style="transform-origin: 10px 20px; transform-box: view-box"/></svg>';
		const svg = host.querySelector('svg')!;
		const polygon = svg.querySelector('polygon')!;
		playback = createSvgPlayback(svg, {
			svg: '',
			duration: 1000,
			tracks: [tracks[0], { ...tracks[0], transformOrigin: 'left' }]
		});
		playback.destroy();
		playback.destroy();
		expect(polygon.style.transformOrigin).toBe('10px 20px');
		expect(polygon.style.transformBox).toBe('view-box');
		expect(animations.every((a) => a.cancel.mock.calls.length === 1)).toBe(true);
	});
});
