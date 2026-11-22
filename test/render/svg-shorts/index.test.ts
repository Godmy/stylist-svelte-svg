import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/svelte';
import SvgShorts from '$stylist/svg/component/molecule/svg-shorts/index.svelte';
import { svgShortDemo } from '$stylist/svg/const/object/svg-short-demo';

let cancel: ReturnType<typeof vi.fn>;

beforeEach(() => {
	cancel = vi.fn();
	vi.stubGlobal(
		'requestAnimationFrame',
		vi.fn(() => 1)
	);
	vi.stubGlobal('cancelAnimationFrame', vi.fn());
	Object.defineProperty(Element.prototype, 'animate', {
		configurable: true,
		value: vi.fn(() => ({ currentTime: 0, pause: vi.fn(), cancel }))
	});
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
	Reflect.deleteProperty(Element.prototype, 'animate');
});

it('exposes an accessible image and range and seeks all tracks', async () => {
	const view = render(SvgShorts, {
		props: { ...svgShortDemo, autoplay: false, startWhenVisible: false }
	});
	expect(view.getByRole('img', { name: svgShortDemo.label })).toBeTruthy();
	const slider = view.getByRole('slider', { name: 'Position' });
	await waitFor(() => expect(slider.hasAttribute('disabled')).toBe(false));
	await fireEvent.input(slider, { target: { value: '800' } });
	expect((slider as HTMLInputElement).value).toBe('800');
});

it('disposes the old transport when SVG and tracks change, then disconnects on unmount', async () => {
	const ready = vi.fn();
	const view = render(SvgShorts, { props: { ...svgShortDemo, autoplay: false, onready: ready } });
	await waitFor(() => expect(ready).toHaveBeenCalled());
	const first = ready.mock.calls[0][0];
	await view.rerender({
		...svgShortDemo,
		svg: svgShortDemo.svg.replace('data-piece="roof"', 'data-piece="roof-new"'),
		tracks: svgShortDemo.tracks.map((track) => ({
			...track,
			selector: track.selector.replace('roof', 'roof-new')
		})),
		autoplay: false,
		onready: ready
	});
	await waitFor(() => expect(cancel).toHaveBeenCalledTimes(3));
	expect(ready).toHaveBeenCalledWith(null);
	expect(ready.mock.calls.at(-1)?.[0]).not.toBe(first);
	view.unmount();
	expect(ready.mock.calls.at(-1)?.[0]).toBe(null);
	expect(cancel).toHaveBeenCalledTimes(6);
});

it('keeps a completed static figure and disabled transport for reduced motion', async () => {
	vi.spyOn(window, 'matchMedia').mockImplementation(
		(query) =>
			({
				matches: query.includes('prefers-reduced-motion'),
				addEventListener: vi.fn(),
				removeEventListener: vi.fn()
			}) as unknown as MediaQueryList
	);
	const view = render(SvgShorts, { props: { ...svgShortDemo, stops: [600, 1200, 1800] } });
	const slider = view.getByRole('slider', { name: 'Position' }) as HTMLInputElement;
	await waitFor(() => expect(slider.value).toBe('1800'));
	expect(slider.disabled).toBe(true);
	expect(view.getByText('Reduced motion is enabled')).toBeTruthy();
});

it('hides transport and switches between the final poster and focused preview', async () => {
	const update = vi.fn();
	const view = render(SvgShorts, {
		props: {
			...svgShortDemo,
			controls: false,
			playOnHover: true,
			hint: 'House assembly',
			startWhenVisible: false,
			onupdate: update
		}
	});
	const preview = view.getByRole('button', {
		name: `Play: ${svgShortDemo.label}`
	}) as HTMLButtonElement;
	await waitFor(() => expect(preview.disabled).toBe(false));
	const hint = view.getByRole('tooltip', { hidden: true });
	expect(hint.textContent).toBe('House assembly');
	expect(preview.getAttribute('aria-describedby')).toBe(hint.id);
	expect(view.queryByRole('slider')).toBeNull();
	expect(view.queryByRole('button', { name: 'Replay' })).toBeNull();
	expect(update.mock.calls.at(-1)?.[0]).toMatchObject({ time: 1800, playing: false });
	await fireEvent.focus(preview);
	expect(update.mock.calls.at(-1)?.[0]).toMatchObject({ time: 0, playing: true });
	await fireEvent.keyDown(preview, { key: 'Escape' });
	expect(hint.hidden).toBe(true);
	await fireEvent.blur(preview);
	expect(update.mock.calls.at(-1)?.[0]).toMatchObject({ time: 1800, playing: false });
	await fireEvent.focus(preview);
	expect(hint.hidden).toBe(false);
});
