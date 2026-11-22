/** One Web Animations track, scoped to elements inside the supplied SVG. Times are milliseconds. */
export type SvgTimelineTrack = {
	selector: string;
	keyframes: Keyframe[];
	at?: number;
	duration: number;
	easing?: string;
	transformOrigin?: string;
	transformBox?: 'fill-box' | 'view-box';
};
