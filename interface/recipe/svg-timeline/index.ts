import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotClass } from '$stylist/theme/interface/slot/class';
import type { SlotSvgTimeline } from '$stylist/svg/interface/slot/svg-timeline';
import type { BehaviorSvgPlayback } from '$stylist/svg/interface/behavior/svg-playback';

export interface RecipeSvgTimeline extends ComputeIntersectAll<
	[SlotClass, SlotSvgTimeline, BehaviorSvgPlayback]
> {}
