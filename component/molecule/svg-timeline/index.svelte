<script lang="ts">
	import type { RecipeSvgTimeline } from '$stylist/svg/interface/recipe/svg-timeline';
	import createSvgTimelineState from '$stylist/svg/component/molecule/svg-timeline/state.svelte';

	let props: RecipeSvgTimeline = $props();
	const state = createSvgTimelineState(() => props);
</script>

<div class={['c-svg-timeline', props.class]} bind:this={state.element}>
	{@html state.markup}
</div>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer svg {
		:where(.c-svg-timeline) {
			width: 100%;
		}
		:global {
			:where(.c-svg-timeline > svg) {
				display: block;
				width: 100%;
				height: auto;
			}
		}
	}
</style>
