import type { ParseKeys } from 'i18next';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { SegmentIndicator } from '@/shared/components/SegmentIndicator/SegmentIndicator.tsx';
import {
	type SupportedLocale,
	setLocale,
	supportedLocales,
} from '@/shared/i18n/i18n.ts';
import { cn } from '@/shared/lib/helpers/cn.ts';
import {
	containerStyles,
	itemStateStyles,
	itemStyles,
} from './LocaleSwitcher.styles.ts';

type LabelKeyByLocale = Record<SupportedLocale, ParseKeys<'common'>>;

const labelKeyByLocale: LabelKeyByLocale = {
	pl: 'locale.pl',
	en: 'locale.en',
};

export function LocaleSwitcher() {
	const { t, i18n } = useTranslation();
	const indicatorId = useId();
	const currentLanguage = i18n.resolvedLanguage;

	return (
		<fieldset className={containerStyles}>
			<legend className="sr-only">{t('locale.groupLabel')}</legend>
			{supportedLocales.map((locale) => {
				const isActive = currentLanguage === locale;

				return (
					<button
						key={locale}
						type="button"
						aria-label={t(labelKeyByLocale[locale])}
						aria-pressed={isActive}
						className={cn(
							itemStyles,
							itemStateStyles[isActive ? 'active' : 'inactive'],
						)}
						onClick={() => setLocale(locale)}
					>
						{isActive && <SegmentIndicator layoutId={indicatorId} />}
						{locale.toUpperCase()}
					</button>
				);
			})}
		</fieldset>
	);
}
