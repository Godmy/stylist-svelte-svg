<script lang="ts">
	import SvgArrowMarker from '$stylist/svg/component/atom/svg-arrow-marker/index.svelte';
	import SvgLine from '$stylist/svg/component/atom/svg-line/index.svelte';
	import type { RecipeSvgArrowMarker } from '$stylist/svg/interface/recipe/svg-arrow-marker';

	// Render of index.story.ts: a marker is visible only on a line that refers to it.
	let args: RecipeSvgArrowMarker = $props();
</script>

<svg viewBox="0 0 200 60" width="400" height="120" class="svg-arrow-marker-story">
	<SvgArrowMarker {...args} />
	<SvgLine
		x1="20"
		y1="30"
		x2="170"
		y2="30"
		stroke="currentColor"
		stroke-width="2"
		marker-end={`url(#${args.id})`}
	/>
</svg>

<style>
	.svg-arrow-marker-story {
		color: var(--color-text-primary);
	}
</style>
