import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Interface messages for svg/component/atom/flag. */
export const SVG_FLAG_MESSAGE = {
	id: 'svg/component/atom/flag',
	role: {
		flag: 'aria-label',
		named: 'aria-label'
	},
	text: {
		en: {
			flag: 'Flag',
			named: '{name} flag'
		},
		ru: {
			flag: 'Флаг',
			named: 'Флаг {name}'
		}
	}
} as const satisfies MessageCatalog;
