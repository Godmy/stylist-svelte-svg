import { describe, expect, it } from 'vitest';
import { resolveSegmentMidpoint } from '$stylist/svg/function/resolve/segment-midpoint';
import { serializeBezierPath } from '$stylist/svg/function/serialize/bezier-path';
import { serializeTrajectoryPath } from '$stylist/svg/function/serialize/trajectory-path';

const right = { x1: 0, y1: 0, x2: 30, y2: 40 };
const left = { x1: 100, y1: 0, x2: 0, y2: 40 };

describe('trajectory path', () => {
	it('draws every trajectory between the same ends', () => {
		expect(serializeTrajectoryPath(right)).toBe('M 0 0 L 30 40');
		expect(serializeTrajectoryPath(right, 'bezier')).toBe('M 0 0 C 15 0, 15 40, 30 40');
		expect(serializeTrajectoryPath(right, 'step')).toBe('M 0 0 L 15 0 L 15 40 L 30 40');
		expect(serializeTrajectoryPath(right, 'arc')).toBe('M 0 0 A 50 50 0 0 1 30 40');
	});

	it('keeps the smallest bend and turns it towards the end on request', () => {
		expect(serializeBezierPath(right, { min: 40 })).toBe('M 0 0 C 40 0, -10 40, 30 40');
		expect(serializeBezierPath(left)).toBe('M 100 0 C 150 0, -50 40, 0 40');
		expect(serializeBezierPath(left, { directional: true })).toBe('M 100 0 C 50 0, 50 40, 0 40');
	});

	it('finds the middle of a segment', () => {
		expect(resolveSegmentMidpoint(right)).toEqual({ x: 15, y: 20 });
	});
});
