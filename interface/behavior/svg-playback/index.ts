import type { ContractSvgPlayback } from '$stylist/svg/interface/contract/svg-playback';
import type { SvgPlaybackSnapshot } from '$stylist/svg/type/object/svg-playback-snapshot';

export interface BehaviorSvgPlayback {
	autoplay?: boolean;
	loop?: boolean;
	/** Pause while outside the viewport. Defaults to true. */
	startWhenVisible?: boolean;
	initialTime?: number;
	onready?: (controller: ContractSvgPlayback | null) => void;
	onupdate?: (snapshot: SvgPlaybackSnapshot) => void;
	onerror?: (error: Error) => void;
}
