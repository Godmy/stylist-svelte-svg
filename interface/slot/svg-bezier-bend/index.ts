/** How far the control points of a horizontal S-curve stand from its ends. */
export interface SlotSvgBezierBend {
	/** Share of the horizontal distance between the ends. */
	ratio?: number;
	/** Smallest distance, in user units. */
	min?: number;
	/** Bend towards the other end even when it lies to the left. */
	directional?: boolean;
}
