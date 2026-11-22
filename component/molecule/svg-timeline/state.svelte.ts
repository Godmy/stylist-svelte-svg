import { untrack } from 'svelte';
import { buildSvgMarkup } from '$stylist/svg/function/script/svg-markup';
import { createSvgPlayback } from '$stylist/svg/function/create/svg-playback';
import type { RecipeSvgTimeline } from '$stylist/svg/interface/recipe/svg-timeline';

export function createSvgTimelineState(getProps: () => RecipeSvgTimeline) {
	const props = $derived(getProps());
	let element = $state<HTMLDivElement | null>(null);
	const markup = $derived(buildSvgMarkup(props.svg, { ariaLabel: props.label }));

	$effect(() => {
		const host = element;
		const source = markup;
		const options = {
			svg: source,
			tracks: props.tracks,
			duration: props.duration,
			label: props.label,
			autoplay: props.autoplay,
			loop: props.loop,
			initialTime: props.initialTime,
			startWhenVisible: props.startWhenVisible,
			onupdate: props.onupdate,
			onerror: props.onerror
		};
		const ready = props.onready;
		if (!host) return;
		const svg = host.querySelector<SVGSVGElement>('svg');
		if (!svg) return;
		const playback = untrack(() => createSvgPlayback(svg, options));
		let observer: IntersectionObserver | undefined;
		untrack(() => {
			if ((options.startWhenVisible ?? true) && typeof IntersectionObserver !== 'undefined') {
				observer = new IntersectionObserver(
					(entries) => {
						playback.setVisible(entries.some((entry) => entry.isIntersecting));
					},
					{ threshold: 0.25 }
				);
				observer.observe(host);
			} else playback.setVisible(true);
			ready?.(playback);
		});
		return () => {
			observer?.disconnect();
			playback.destroy();
			untrack(() => ready?.(null));
		};
	});

	return {
		get element() {
			return element;
		},
		set element(value: HTMLDivElement | null) {
			element = value;
		},
		get markup() {
			return markup;
		}
	};
}

export default createSvgTimelineState;
