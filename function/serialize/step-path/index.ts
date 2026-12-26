import type { SlotSvgSegment } from '$stylist/svg/interface/slot/svg-segment';

/** Right-angled path with its vertical part halfway between the ends. */
export function serializeStepPath({ x1, y1, x2, y2 }: SlotSvgSegment): string {
	const middle = x1 + (x2 - x1) / 2;
	return `M ${x1} ${y1} L ${middle} ${y1} L ${middle} ${y2} L ${x2} ${y2}`;
}
