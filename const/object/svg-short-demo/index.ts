import type { SlotSvgTimeline } from '$stylist/svg/interface/slot/svg-timeline';

/** Serializable story fixture: three pieces form a house on one shared timeline. */
export const svgShortDemo = {
	svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100" width="360" height="300"><polygon data-piece="roof" points="60,10 105,50 15,50" fill="#b07a32"/><rect data-piece="wall" x="30" y="50" width="60" height="40" fill="#406b8b"/><rect data-piece="door" x="50" y="65" width="20" height="25" fill="#183b56"/></svg>',
	label: 'Three pieces assemble into a house',
	duration: 1800,
	tracks: [
		{
			selector: '[data-piece="roof"]',
			duration: 600,
			keyframes: [
				{ opacity: 0, transform: 'translateY(-12px)' },
				{ opacity: 1, transform: 'translateY(0px)' }
			]
		},
		{
			selector: '[data-piece="wall"]',
			at: 600,
			duration: 600,
			keyframes: [{ opacity: 0 }, { opacity: 1 }]
		},
		{
			selector: '[data-piece="door"]',
			at: 1200,
			duration: 600,
			keyframes: [{ opacity: 0 }, { opacity: 1 }]
		}
	]
} satisfies SlotSvgTimeline;
