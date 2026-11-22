import SvgShorts from '$stylist/svg/component/molecule/svg-shorts/index.svelte';
import type { RecipeSvgShorts } from '$stylist/svg/interface/recipe/svg-shorts';
import type { ContractStory } from '$stylist/html/interface/contract/story';
import { svgShortDemo } from '$stylist/svg/const/object/svg-short-demo';

export default {
	component: SvgShorts,
	title: 'SvgShorts',
	description:
		'Watch, pause, seek and replay the house assembly, or advance it in three explicit steps.',
	args: { ...svgShortDemo, caption: 'From separate pieces to a finished house.' },
	controls: {
		controls: { type: 'boolean', label: 'Show transport' },
		playOnHover: { type: 'boolean', label: 'Loop on hover or focus' },
		caption: { type: 'text', label: 'Caption' },
		hint: { type: 'text', label: 'Hover hint' },
		loop: { type: 'boolean', label: 'Loop' },
		stops: { type: 'json', label: 'Checkpoints (ms)' },
		actionLabel: { type: 'text', label: 'Step button' }
	},
	presets: {
		'Hover preview': {
			autoplay: false,
			controls: false,
			playOnHover: true,
			stops: [],
			hint: 'House assembly'
		},
		'Watch clip': { autoplay: true, stops: [] },
		'Three steps': { autoplay: false, stops: [600, 1200, 1800], actionLabel: 'Next piece' }
	},
	layout: 'centered'
} satisfies ContractStory<RecipeSvgShorts>;
