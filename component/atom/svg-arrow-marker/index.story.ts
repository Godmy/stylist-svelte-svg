import SvgArrowMarker from '$stylist/svg/component/atom/svg-arrow-marker/index.svelte';
import type { RecipeSvgArrowMarker } from '$stylist/svg/interface/recipe/svg-arrow-marker';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Arrowhead definition; index.story.svelte supplies the line that uses it. */
export default {
	component: SvgArrowMarker,
	title: 'SvgArrowMarker',
	description: 'Общая стрелка для SVG-линий: цвет берётся из группы, направление — из линии',
	args: { id: 'svg-arrow-marker-demo', shape: 'filled', length: 10, units: 'strokeWidth' },
	controls: {
		shape: { type: 'select', options: ['filled', 'open'] },
		length: { type: 'range', min: 4, max: 20, step: 1 },
		breadth: { type: 'range', min: 4, max: 20, step: 1 },
		units: { type: 'select', options: ['strokeWidth', 'userSpaceOnUse'] }
	},
	presets: {
		Open: { shape: 'open', length: 8, breadth: 8, units: 'userSpaceOnUse' }
	},
	layout: 'centered'
} satisfies ContractStory<RecipeSvgArrowMarker>;
