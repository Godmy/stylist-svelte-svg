import type { SvgPlaybackSnapshot } from '$stylist/svg/type/object/svg-playback-snapshot';

/** Imperative transport for a finite SVG clip. Offscreen time never advances. */
export interface ContractSvgPlayback {
	readonly snapshot: SvgPlaybackSnapshot;
	play(): void;
	pause(): void;
	replay(): void;
	seek(time: number): void;
	playTo(time: number): void;
	setVisible(visible: boolean): void;
	destroy(): void;
}
