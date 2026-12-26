import { serializeArcPath } from '$stylist/svg/function/serialize/arc-path';
import { serializeBezierPath } from '$stylist/svg/function/serialize/bezier-path';
import { serializeStepPath } from '$stylist/svg/function/serialize/step-path';
import { serializeStraightPath } from '$stylist/svg/function/serialize/straight-path';
import type { SlotSvgSegment } from '$stylist/svg/interface/slot/svg-segment';
import type { TokenSvgTrajectory } from '$stylist/svg/type/alias/svg-trajectory';

export function serializeTrajectoryPath(
	segment: SlotSvgSegment,
	trajectory: TokenSvgTrajectory = 'straight'
): string {
	switch (trajectory) {
		case 'bezier':
			return serializeBezierPath(segment);
		case 'step':
			return serializeStepPath(segment);
		case 'arc':
			return serializeArcPath(segment);
		case 'straight':
			return serializeStraightPath(segment);
	}
}
