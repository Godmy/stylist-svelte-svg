import type { SlotSvgTimeline } from '$stylist/svg/interface/slot/svg-timeline';
import type { BehaviorSvgPlayback } from '$stylist/svg/interface/behavior/svg-playback';
import type { ContractSvgPlayback } from '$stylist/svg/interface/contract/svg-playback';
import type { SvgPlaybackSnapshot } from '$stylist/svg/type/object/svg-playback-snapshot';

/** One clock samples paused WAAPI tracks: seeking, pausing and step playback share the same frame. */
export function createSvgPlayback(
	element: SVGSVGElement,
	options: SlotSvgTimeline & BehaviorSvgPlayback
): ContractSvgPlayback {
	const duration = Number.isFinite(options.duration) ? Math.max(0, options.duration) : 0;
	const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
	let reducedMotion = media?.matches ?? false;
	let available = typeof element.animate === 'function';
	let time = Math.min(duration, Math.max(0, options.initialTime ?? 0));
	if (!Number.isFinite(time)) time = 0;
	let wanted = options.autoplay ?? false;
	let visible = !(options.startWhenVisible ?? true);
	let destroyed = false;
	let frame: number | undefined;
	let last = 0;
	let until = duration;
	let repeating = options.loop ?? false;
	const animations: Animation[] = [];
	const restore = new Map<SVGElement, () => void>();

	function snapshot(): SvgPlaybackSnapshot {
		return {
			time,
			duration,
			playing: wanted && visible && !document.hidden && !reducedMotion && available && duration > 0,
			finished: time >= duration,
			reducedMotion,
			available
		};
	}
	function notify() {
		if (!destroyed) options.onupdate?.(snapshot());
	}
	function sample() {
		for (const animation of animations) animation.currentTime = time;
	}
	function cancelFrame() {
		if (frame !== undefined) cancelAnimationFrame(frame);
		frame = undefined;
	}
	function sync() {
		cancelFrame();
		if (snapshot().playing) {
			last = performance.now();
			frame = requestAnimationFrame(tick);
		}
		notify();
	}
	function tick(now: number) {
		frame = undefined;
		if (destroyed || !snapshot().playing) return;
		time += Math.max(0, now - last);
		last = now;
		if (time >= until) {
			if (repeating && until === duration && duration > 0) time %= duration;
			else {
				time = until;
				wanted = false;
			}
		}
		sample();
		notify();
		if (snapshot().playing) frame = requestAnimationFrame(tick);
	}
	function settle() {
		time = duration;
		wanted = false;
		sample();
		sync();
	}
	function seek(value: number) {
		if (destroyed || !Number.isFinite(value)) return;
		wanted = false;
		until = duration;
		time = reducedMotion || !available ? duration : Math.min(duration, Math.max(0, value));
		sample();
		sync();
	}
	function playTo(value: number, repeat = false) {
		if (destroyed || !Number.isFinite(value)) return;
		if (reducedMotion || !available || duration === 0) {
			settle();
			return;
		}
		until = Math.min(duration, Math.max(time, value));
		repeating = repeat;
		wanted = until > time;
		sync();
	}
	function play() {
		if (time >= duration) seek(0);
		playTo(duration, options.loop ?? false);
	}
	function pause() {
		wanted = false;
		sync();
	}
	function replay() {
		seek(0);
		play();
	}
	function setVisible(value: boolean) {
		visible = value;
		sync();
	}
	function visibilityChanged() {
		sync();
	}
	function preferenceChanged() {
		reducedMotion = media?.matches ?? false;
		if (reducedMotion) settle();
		else sync();
	}

	try {
		if (available)
			for (const track of options.tracks) {
				const targets = element.querySelectorAll<SVGElement>(track.selector);
				if (!targets.length) throw new Error(`SVG timeline target not found: ${track.selector}`);
				for (const target of targets) {
					if (!restore.has(target)) {
						const previous = {
							box: target.style.transformBox,
							origin: target.style.transformOrigin
						};
						restore.set(target, () => {
							target.style.transformBox = previous.box;
							target.style.transformOrigin = previous.origin;
						});
					}
					target.style.transformBox = track.transformBox ?? 'fill-box';
					target.style.transformOrigin = track.transformOrigin ?? 'center';
					const animation = target.animate(track.keyframes, {
						delay: Number.isFinite(track.at) ? Math.max(0, track.at ?? 0) : 0,
						duration: Number.isFinite(track.duration) ? Math.max(0, track.duration) : 0,
						easing: track.easing ?? 'ease-in-out',
						fill: 'both'
					});
					animation.pause();
					animations.push(animation);
				}
			}
	} catch (error) {
		for (const animation of animations) animation.cancel();
		animations.length = 0;
		available = false;
		options.onerror?.(error instanceof Error ? error : new Error(String(error)));
	}
	if (reducedMotion || !available || duration === 0) {
		time = duration;
		wanted = false;
	}
	sample();
	document.addEventListener('visibilitychange', visibilityChanged);
	media?.addEventListener('change', preferenceChanged);
	sync();

	return {
		get snapshot() {
			return snapshot();
		},
		play,
		pause,
		replay,
		seek,
		playTo,
		setVisible,
		destroy() {
			if (destroyed) return;
			destroyed = true;
			wanted = false;
			cancelFrame();
			for (const animation of animations) animation.cancel();
			for (const reset of restore.values()) reset();
			document.removeEventListener('visibilitychange', visibilityChanged);
			media?.removeEventListener('change', preferenceChanged);
		}
	};
}
