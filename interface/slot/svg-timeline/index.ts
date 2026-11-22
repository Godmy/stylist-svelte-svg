import type { SvgTimelineTrack } from '$stylist/svg/type/object/svg-timeline-track';

export interface SlotSvgTimeline {
	/** Trusted application SVG only, like Svg.svg. This is not an HTML sanitizer. */
	svg: string;
	tracks: readonly SvgTimelineTrack[];
	duration: number;
	/** Accessible description of the figure, not of its playback controls. */
	label?: string;
}
