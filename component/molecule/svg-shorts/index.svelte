<script lang="ts">
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { SVG_SVG_SHORTS_MESSAGE } from '$stylist/svg/const/record/svg-shorts-message';
	const t = useMessage(SVG_SVG_SHORTS_MESSAGE);

	import type { RecipeSvgShorts } from '$stylist/svg/interface/recipe/svg-shorts';
	import SvgTimeline from '$stylist/svg/component/molecule/svg-timeline/index.svelte';
	import createSvgShortsState from '$stylist/svg/component/molecule/svg-shorts/state.svelte';

	let props: RecipeSvgShorts = $props();
	const hintId = $props.id();
	const state = createSvgShortsState(() => props);
</script>

{#snippet timeline()}
	<SvgTimeline
		svg={props.svg}
		tracks={props.tracks}
		duration={props.duration}
		label={props.label}
		autoplay={state.autoplay}
		loop={props.playOnHover ? true : props.loop}
		initialTime={state.initialTime}
		startWhenVisible={props.startWhenVisible}
		onready={state.connect}
		onupdate={state.update}
		onerror={props.onerror}
	/>
{/snippet}

<figure class={['c-svg-shorts', props.class]}>
	{#if props.playOnHover}
		<div
			class="c-svg-shorts__preview-region"
			role="group"
			onpointerenter={state.pointerEnter}
			onpointerleave={state.pointerLeave}
		>
			<button
				type="button"
				class="c-svg-shorts__preview"
				aria-label={props.label
					? t('previewLabel', { play: state.labels.play, label: props.label })
					: state.labels.play}
				aria-describedby={props.hint ? hintId : undefined}
				disabled={state.disabled}
				onfocus={state.startPreview}
				onblur={state.endPreview}
				onclick={state.startPreview}
				onkeydown={state.keydown}
			>
				{@render timeline()}
			</button>
			{#if props.hint}
				<span id={hintId} role="tooltip" class="c-svg-shorts__hint" hidden={state.hintDismissed}
					>{props.hint}</span
				>
			{/if}
		</div>
	{:else}
		{@render timeline()}
	{/if}
	{#if props.caption}<figcaption>{props.caption}</figcaption>{/if}
	{#if props.controls !== false}
		<div class="c-svg-shorts__controls">
			{#if state.stepped}
				<button
					type="button"
					onclick={state.advance}
					disabled={state.disabled || state.next === undefined || state.snapshot.playing}
					>{state.stepLabel}</button
				>
			{:else}
				<button type="button" onclick={state.toggle} disabled={state.disabled}
					>{state.snapshot.playing ? state.labels.pause : state.labels.play}</button
				>
			{/if}
			<button type="button" onclick={state.replay} disabled={state.disabled}
				>{state.labels.replay}</button
			>
			<input
				type="range"
				min="0"
				max={props.duration}
				step="1"
				value={state.snapshot.time}
				oninput={state.seek}
				aria-label={state.labels.seek}
				disabled={state.disabled}
			/>
		</div>
		{#if state.snapshot.reducedMotion}<small>{state.labels.reducedMotion}</small>{/if}
	{/if}
</figure>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer svg {
		:where(.c-svg-shorts) {
			margin: 0;
			width: 100%;
		}
		:where(.c-svg-shorts__preview) {
			display: block;
			width: 100%;
			padding: 0;
			border: 0;
			border-radius: inherit;
			background: transparent;
			color: inherit;
			font: inherit;
			cursor: pointer;
		}
		:where(.c-svg-shorts__preview-region) {
			position: relative;
		}
		:where(.c-svg-shorts__hint) {
			position: absolute;
			z-index: 1;
			inset-inline-end: var(--space-2, 0.5rem);
			inset-block-start: var(--space-2, 0.5rem);
			width: max-content;
			max-width: calc(100% - var(--space-4, 1rem));
			padding: var(--space-2, 0.5rem) var(--space-3, 0.75rem);
			border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
			border-radius: var(--radius-md, 0.5rem);
			background: var(--color-tooltip-bg, var(--color-primary-950, #0b1d32));
			color: var(--color-tooltip-fg, var(--color-primary-50, #edf5fc));
			box-shadow: var(--shadow-md, 0 4px 14px rgb(0 0 0 / 15%));
			font-size: var(--font-size-sm, 0.875rem);
			text-align: center;
			opacity: 0;
			visibility: hidden;
		}
		:where(
			.c-svg-shorts__preview-region:hover .c-svg-shorts__hint,
			.c-svg-shorts__preview-region:focus-within .c-svg-shorts__hint
		) {
			opacity: 1;
			visibility: visible;
		}
		:where(.c-svg-shorts__preview:disabled) {
			opacity: 1;
			cursor: default;
		}
		:where(.c-svg-shorts__preview:focus-visible) {
			outline: 2px solid currentColor;
			outline-offset: var(--space-1, 0.25rem);
		}
		:where(.c-svg-shorts__controls) {
			display: flex;
			align-items: center;
			flex-wrap: wrap;
			gap: var(--space-2, 0.5rem);
			margin-block-start: var(--space-3, 0.75rem);
		}
		:where(.c-svg-shorts__controls button) {
			min-height: var(--space-11, 2.75rem);
			padding: var(--space-2, 0.5rem) var(--space-3, 0.75rem);
			border: 1px solid currentColor;
			border-radius: var(--radius-md, 0.5rem);
			background: transparent;
			color: inherit;
			font: inherit;
			cursor: pointer;
		}
		:where(.c-svg-shorts__controls button:disabled) {
			opacity: var(--opacity-50, 0.5);
			cursor: default;
		}
		:where(
			.c-svg-shorts__controls button:focus-visible,
			.c-svg-shorts__controls input:focus-visible
		) {
			outline: 2px solid currentColor;
			outline-offset: var(--space-1, 0.25rem);
		}
		:where(.c-svg-shorts__controls input) {
			flex: 1 1 5rem;
			min-width: 0;
			width: 100%;
			min-height: var(--space-11, 2.75rem);
			accent-color: currentColor;
		}
	}
</style>
