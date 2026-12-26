import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TokenSvgArrowShape } from '$stylist/svg/type/alias/svg-arrow-shape';

export interface RecipeSvgArrowMarker extends ComputeIntersectAll<
	[
		{
			/** Unique in the document; lines refer to it as `url(#id)`. */
			id: string;
			/** Filled triangle or open chevron. */
			shape?: TokenSvgArrowShape;
			/** Length along the line. */
			length?: number;
			/** Size across the line; 0.7 of the length by default. */
			breadth?: number;
			/** Whether the sizes are multiplied by the stroke width of the line. */
			units?: 'strokeWidth' | 'userSpaceOnUse';
		}
	]
> {}
