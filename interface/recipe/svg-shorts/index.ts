import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { RecipeSvgTimeline } from '$stylist/svg/interface/recipe/svg-timeline';
import type { BehaviorSvgPreview } from '$stylist/svg/interface/behavior/svg-preview';

export interface RecipeSvgShorts extends ComputeIntersectAll<
	[
		RecipeSvgTimeline,
		{
			/** Show transport buttons and the seek slider. Defaults to true. */
			controls?: boolean;
			caption?: string;
			/** Styled name hint for the hover preview; also available to assistive technology. */
			hint?: string;
			/** Explicit checkpoints for a clip advanced by a visitor, e.g. [800, 1600, 2400]. */
			stops?: readonly number[];
			actionLabel?: string;
			labels?: {
				play?: string;
				pause?: string;
				replay?: string;
				seek?: string;
				next?: string;
				reducedMotion?: string;
			};
		},
		BehaviorSvgPreview
	]
> {}
