import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import SvgConnection from '$stylist/svg/component/molecule/svg-connection/index.svelte';

afterEach(cleanup);

const segment = { x1: 0, y1: 0, x2: 30, y2: 40 };

describe('SvgConnection', () => {
	it('gives every instance its own arrow', () => {
		render(SvgConnection, segment);
		render(SvgConnection, segment);
		const ids = [...document.querySelectorAll('marker')].map((marker) => marker.id);
		expect(new Set(ids).size).toBe(2);
		const paths = [...document.querySelectorAll('.svg-connection__path')];
		expect(paths.map((path) => path.getAttribute('marker-end'))).toEqual(
			ids.map((id) => `url(#${id})`)
		);
	});

	it('paints the line and the arrow with one color', () => {
		const { container } = render(SvgConnection, { ...segment, color: 'red', strokeWidth: 3 });
		const group = container.querySelector<SVGGElement>('.svg-connection')!;
		expect(group.style.getPropertyValue('--svg-connection-color')).toBe('red');
		expect(group.style.getPropertyValue('--svg-connection-width')).toBe('3');
		expect(group.querySelector('.svg-connection__path')?.getAttribute('stroke')).toBe(
			'currentColor'
		);
		expect(group.querySelector('marker path')?.getAttribute('fill')).toBe('currentColor');
	});

	it('draws neither the arrow nor the hit area unless asked', () => {
		const { container } = render(SvgConnection, { ...segment, showArrow: false });
		expect(container.querySelector('marker')).toBeNull();
		expect(container.querySelector('[marker-end]')).toBeNull();
		expect(container.querySelector('.svg-connection__hit')).toBeNull();
	});

	it('prefers ready path data', () => {
		const { container } = render(SvgConnection, { ...segment, d: 'M 1 1 L 2 2' });
		expect(container.querySelector('.svg-connection__path')?.getAttribute('d')).toBe('M 1 1 L 2 2');
	});
});
