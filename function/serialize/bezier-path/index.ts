import type { SlotSvgBezierBend } from '$stylist/svg/interface/slot/svg-bezier-bend';
import type { SlotSvgSegment } from '$stylist/svg/interface/slot/svg-segment';

/** Horizontal S-curve: leaves the start and enters the end along the X axis. */
export function serializeBezierPath(
	{ x1, y1, x2, y2 }: SlotSvgSegment,
	{ ratio = 0.5, min = 0, directional = false }: SlotSvgBezierBend = {}
): string {
	const distance = Math.max(min, Math.abs(x2 - x1) * ratio);
	const bend = directional && x2 < x1 ? -distance : distance;
	return `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`;
}
