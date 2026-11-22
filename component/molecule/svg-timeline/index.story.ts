import SvgTimeline from '$stylist/svg/component/molecule/svg-timeline/index.svelte';
import type { RecipeSvgTimeline } from '$stylist/svg/interface/recipe/svg-timeline';
import type { ContractStory } from '$stylist/html/interface/contract/story';
import { svgShortDemo } from '$stylist/svg/const/object/svg-short-demo';

export default {
	component: SvgTimeline,
	title: 'SvgTimeline',
	description:
		'Three scoped SVG tracks share one finite clock. Pauses outside the viewport; reduced motion shows the completed figure.',
	args: { ...svgShortDemo, autoplay: true },
	controls: {
		autoplay: { type: 'boolean', label: 'Autoplay' },
		loop: { type: 'boolean', label: 'Loop' },
		initialTime: { type: 'range', label: 'Start at (ms)', min: 0, max: 1800, step: 100 },
		tracks: { type: 'json', label: 'Tracks' }
	},
	presets: { Loop: { loop: true }, Poster: { autoplay: false, initialTime: 1800 } },
	layout: 'centered'
} satisfies ContractStory<RecipeSvgTimeline>;
