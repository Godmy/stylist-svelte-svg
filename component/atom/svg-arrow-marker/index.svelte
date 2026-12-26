<script lang="ts">
	import type { RecipeSvgArrowMarker } from '$stylist/svg/interface/recipe/svg-arrow-marker';

	let {
		id,
		shape = 'filled',
		length = 10,
		breadth = length * 0.7,
		units = 'strokeWidth'
	}: RecipeSvgArrowMarker = $props();
</script>

<!-- currentColor comes from the parent of the marker, so keep it in the group of its line. -->
<defs>
	<marker
		{id}
		viewBox="0 0 10 10"
		refX="9"
		refY="5"
		markerWidth={length}
		markerHeight={breadth}
		markerUnits={units}
		preserveAspectRatio="none"
		orient="auto-start-reverse"
		overflow="visible"
	>
		{#if shape === 'open'}
			<path d="M 0 0 L 10 5 L 0 10" fill="none" stroke="currentColor" stroke-width="1.25" />
		{:else}
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		{/if}
	</marker>
</defs>
