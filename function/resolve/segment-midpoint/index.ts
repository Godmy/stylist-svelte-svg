import type { SlotSvgSegment } from '$stylist/svg/interface/slot/svg-segment';

export function resolveSegmentMidpoint({ x1, y1, x2, y2 }: SlotSvgSegment): {
	x: number;
	y: number;
} {
	return { x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
}
