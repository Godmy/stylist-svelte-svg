import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
export interface RecipeFlag extends ComputeIntersectAll<
	[Omit<HTMLAttributes<HTMLSpanElement>, 'class'>]
> {
	flag?: string;
	code?: string;
	class?: string;
	size?: number | string;
}
