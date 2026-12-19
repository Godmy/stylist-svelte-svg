import { useMessage } from '$stylist/localization/function/hook/use-message';
import { SVG_SVG_SHORTS_MESSAGE } from '$stylist/svg/const/record/svg-shorts-message';
import type { RecipeSvgShorts } from '$stylist/svg/interface/recipe/svg-shorts';
import type { ContractSvgPlayback } from '$stylist/svg/interface/contract/svg-playback';
import type { SvgPlaybackSnapshot } from '$stylist/svg/type/object/svg-playback-snapshot';
import { unique } from '$stylist/theme/function/collection/unique';

export function createSvgShortsState(getProps: () => RecipeSvgShorts) {
	const t = useMessage(SVG_SVG_SHORTS_MESSAGE);
	const props = $derived(getProps());
	let controller = $state.raw<ContractSvgPlayback | null>(null);
	let hintDismissed = $state(false);
	let snapshot = $state<SvgPlaybackSnapshot>({
		time: 0,
		duration: 0,
		playing: false,
		finished: false,
		reducedMotion: false,
		available: false
	});
	const stops = $derived(
		unique(props.stops ?? [])
			.filter((time) => Number.isFinite(time) && time > 0 && time <= props.duration)
			.sort((a, b) => a - b)
	);
	const next = $derived(stops.find((time) => time > snapshot.time + 0.5));
	const labels = $derived({
		play: props.labels?.play ?? t('play'),
		pause: props.labels?.pause ?? t('pause'),
		replay: props.labels?.replay ?? t('replay'),
		seek: props.labels?.seek ?? t('seek'),
		next: props.labels?.next ?? t('next'),
		reducedMotion: props.labels?.reducedMotion ?? t('reducedMotion')
	});
	const disabled = $derived(
		!controller || !snapshot.available || snapshot.reducedMotion || snapshot.duration <= 0
	);

	function connect(value: ContractSvgPlayback | null) {
		controller = value;
		props.onready?.(value);
	}
	function update(value: SvgPlaybackSnapshot) {
		snapshot = value;
		props.onupdate?.(value);
	}
	function toggle() {
		if (snapshot.playing) controller?.pause();
		else controller?.play();
	}
	function replay() {
		if (stops.length) controller?.seek(props.initialTime ?? 0);
		else controller?.replay();
	}
	function advance() {
		if (next !== undefined) controller?.playTo(next);
	}
	function seek(event: Event) {
		controller?.seek(Number((event.currentTarget as HTMLInputElement).value));
	}
	function startPreview() {
		hintDismissed = false;
		if (!disabled) controller?.replay();
	}
	function keydown(event: KeyboardEvent) {
		if (event.key === 'Escape') hintDismissed = true;
	}
	function endPreview() {
		controller?.seek(props.duration);
	}
	function pointerEnter(event: PointerEvent) {
		if (event.pointerType === 'mouse' || event.pointerType === 'pen') startPreview();
	}
	function pointerLeave(event: PointerEvent) {
		if (event.pointerType === 'mouse' || event.pointerType === 'pen') endPreview();
	}

	return {
		connect,
		update,
		toggle,
		replay,
		advance,
		seek,
		startPreview,
		endPreview,
		pointerEnter,
		pointerLeave,
		keydown,
		get hintDismissed() {
			return hintDismissed;
		},
		get snapshot() {
			return snapshot;
		},
		get labels() {
			return labels;
		},
		get disabled() {
			return disabled;
		},
		get stepped() {
			return stops.length > 0;
		},
		get next() {
			return next;
		},
		get stepLabel() {
			return props.actionLabel ?? labels.next;
		},
		get autoplay() {
			return props.playOnHover ? false : (props.autoplay ?? stops.length === 0);
		},
		get initialTime() {
			return props.initialTime ?? (props.playOnHover ? props.duration : undefined);
		}
	};
}

export default createSvgShortsState;
