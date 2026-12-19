import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Interface messages for svg/component/molecule/svg-shorts. */
export const SVG_SVG_SHORTS_MESSAGE = {
	id: 'svg/component/molecule/svg-shorts',
	role: {
		play: 'action',
		pause: 'action',
		replay: 'action',
		seek: 'aria-label',
		next: 'action',
		reducedMotion: 'status',
		previewLabel: 'aria-label'
	},
	text: {
		en: {
			play: 'Play',
			pause: 'Pause',
			replay: 'Replay',
			seek: 'Position',
			next: 'Next step',
			reducedMotion: 'Reduced motion is enabled',
			previewLabel: '{play}: {label}'
		},
		ru: {
			play: 'Воспроизвести',
			pause: 'Пауза',
			replay: 'Повторить',
			seek: 'Позиция',
			next: 'Следующий шаг',
			reducedMotion: 'Включено уменьшение движения',
			previewLabel: '{play}: {label}'
		}
	}
} as const satisfies MessageCatalog;
