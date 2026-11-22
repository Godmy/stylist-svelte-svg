import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { RecipeSvgTimeline } from '$stylist/svg/interface/recipe/svg-timeline';
import type { SlotSvgShorts } from '$stylist/svg/interface/slot/svg-shorts';
import type { BehaviorSvgPreview } from '$stylist/svg/interface/behavior/svg-preview';

export interface RecipeSvgShorts extends ComputeIntersectAll<
	[RecipeSvgTimeline, SlotSvgShorts, BehaviorSvgPreview]
> {}
