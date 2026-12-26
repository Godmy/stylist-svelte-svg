import SvgConnection from '$stylist/svg/component/molecule/svg-connection/index.svelte';
import type { RecipeSvgConnection } from '$stylist/svg/interface/recipe/svg-connection';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Base of the ERD, IDEF0, ontology, Graphviz and node connections. */
export default {
	component: SvgConnection,
	title: 'SvgConnection',
	description: 'Связь между двумя точками: форма пути, цвет, пунктир и стрелка',
	args: {
		x1: 20,
		y1: 20,
		x2: 180,
		y2: 80,
		trajectory: 'bezier',
		color: 'var(--color-primary-500)',
		strokeWidth: 2,
		showArrow: true
	},
	controls: {
		trajectory: { type: 'select', options: ['straight', 'bezier', 'step', 'arc'] },
		color: { type: 'color' },
		strokeWidth: { type: 'range', min: 1, max: 8, step: 1 },
		dasharray: { type: 'text' },
		showArrow: { type: 'boolean' },
		x1: { type: 'number' },
		y1: { type: 'number' },
		x2: { type: 'number' },
		y2: { type: 'number' }
	},
	presets: {
		Straight: { trajectory: 'straight' },
		'Dashed step': { trajectory: 'step', dasharray: '5 5' },
		'Without arrow': { trajectory: 'arc', showArrow: false }
	},
	context: {
		kind: 'element',
		tag: 'svg',
		attrs: { viewBox: '0 0 200 100', width: 400, height: 200 },
		children: [{ kind: 'outlet' }]
	},
	layout: 'centered'
} satisfies ContractStory<RecipeSvgConnection>;
