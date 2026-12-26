<script lang="ts">
	import SvgArrowMarker from '$stylist/svg/component/atom/svg-arrow-marker/index.svelte';
	import SvgPath from '$stylist/svg/component/atom/svg-path/index.svelte';
	import { serializeTrajectoryPath } from '$stylist/svg/function/serialize/trajectory-path';
	import type { RecipeSvgConnection } from '$stylist/svg/interface/recipe/svg-connection';

	let {
		x1,
		y1,
		x2,
		y2,
		trajectory = 'straight',
		d,
		color,
		strokeWidth,
		dasharray,
		showArrow = true,
		arrow,
		class: className,
		pathClass,
		hitWidth,
		pathContent,
		children,
		...rest
	}: RecipeSvgConnection = $props();

	const uid = $props.id();
	const markerId = `svg-connection-arrow-${uid}`;
	const path = $derived(d ?? serializeTrajectoryPath({ x1, y1, x2, y2 }, trajectory));
</script>

<g
	{...rest}
	class={['svg-connection', className]}
	style:--svg-connection-color={color}
	style:--svg-connection-width={strokeWidth}
>
	{#if showArrow}
		<SvgArrowMarker {...arrow} id={markerId} />
	{/if}
	{#if hitWidth}
		<SvgPath
			class="svg-connection__hit"
			d={path}
			fill="none"
			stroke="transparent"
			stroke-width={hitWidth}
		/>
	{/if}
	<SvgPath
		class={pathClass ? `svg-connection__path ${pathClass}` : 'svg-connection__path'}
		d={path}
		fill="none"
		stroke="currentColor"
		stroke-dasharray={dasharray}
		marker-end={showArrow ? `url(#${markerId})` : undefined}
		children={pathContent}
	/>
	{@render children?.()}
</g>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer svg {
		:global {
			:where(.svg-connection) {
				color: var(--svg-connection-color, inherit);
			}
			:where(.svg-connection__path) {
				stroke-width: var(--svg-connection-width, 2);
			}
			:where(.svg-connection__hit) {
				cursor: pointer;
				pointer-events: stroke;
			}
		}
	}
</style>
