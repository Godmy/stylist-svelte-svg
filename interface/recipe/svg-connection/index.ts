import type { Snippet } from 'svelte';
import type { SVGAttributes } from 'svelte/elements';
import type { RecipeSvgArrowMarker } from '$stylist/svg/interface/recipe/svg-arrow-marker';
import type { SlotSvgSegment } from '$stylist/svg/interface/slot/svg-segment';
import type { TokenSvgTrajectory } from '$stylist/svg/type/alias/svg-trajectory';
import type { SlotChildren } from '$stylist/theme/interface/slot/children';
import type { SlotClass } from '$stylist/theme/interface/slot/class';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeSvgConnection extends ComputeIntersectAll<
	[
		SlotSvgSegment,
		SlotClass,
		SlotChildren,
		Omit<
			SVGAttributes<SVGGElement>,
			'class' | 'children' | 'color' | 'd' | 'x1' | 'y1' | 'x2' | 'y2'
		>,
		{
			trajectory?: TokenSvgTrajectory;
			/** Ready path data; replaces the trajectory between the two points. */
			d?: string;
			/** Color of the line and its arrow; without it `--svg-connection-color` applies. */
			color?: string;
			/** Width of the line; without it `--svg-connection-width` applies. */
			strokeWidth?: number;
			dasharray?: string;
			showArrow?: boolean;
			arrow?: Omit<RecipeSvgArrowMarker, 'id'>;
			pathClass?: string;
			/** Width of the transparent path that catches the pointer; none by default. */
			hitWidth?: number;
			/** Content of the visible path, for example `<animate>`. */
			pathContent?: Snippet;
		}
	]
> {}
