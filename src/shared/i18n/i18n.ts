import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { config } from '@/shared/lib/config/config.ts';
import enAuth from './locales/en/auth.json';
import enAvailability from './locales/en/availability.json';
import enCommon from './locales/en/common.json';
import enEmployees from './locales/en/employees.json';
import enErrors from './locales/en/errors.json';
import enLanding from './locales/en/landing.json';
import enNews from './locales/en/news.json';
import enPositions from './locales/en/positions.json';
import enSchedule from './locales/en/schedule.json';
import enSettings from './locales/en/settings.json';
import plAuth from './locales/pl/auth.json';
import plAvailability from './locales/pl/availability.json';
import plCommon from './locales/pl/common.json';
import plEmployees from './locales/pl/employees.json';
import plErrors from './locales/pl/errors.json';
import plLanding from './locales/pl/landing.json';
import plNews from './locales/pl/news.json';
import plPositions from './locales/pl/positions.json';
import plSchedule from './locales/pl/schedule.json';
import plSettings from './locales/pl/settings.json';

const resources = {
	pl: {
		common: plCommon,
		errors: plErrors,
		auth: plAuth,
		landing: plLanding,
		news: plNews,
		availability: plAvailability,
		schedule: plSchedule,
		employees: plEmployees,
		positions: plPositions,
		settings: plSettings,
	},
	en: {
		common: enCommon,
		errors: enErrors,
		auth: enAuth,
		landing: enLanding,
		news: enNews,
		availability: enAvailability,
		schedule: enSchedule,
		employees: enEmployees,
		positions: enPositions,
		settings: enSettings,
	},
} as const;

type SupportedLocale = keyof typeof resources;
const supportedLocales = Object.keys(resources) as SupportedLocale[];

function isSupportedLocale(value: string): value is SupportedLocale {
	return Object.hasOwn(resources, value);
}

function getInitialLocale(): SupportedLocale {
	const locale =
		getStoredLocale() ?? document.documentElement.lang.split('-')[0];
	return isSupportedLocale(locale) ? locale : 'pl';
}

function getStoredLocale(): string | null {
	try {
		return localStorage.getItem(config.storageKeys.locale);
	} catch (error) {
		console.error('getStoredLocale()', error);
		return null;
	}
}

function setLocale(locale: SupportedLocale): void {
	try {
		localStorage.setItem(config.storageKeys.locale, locale);
	} catch (error) {
		console.error(error);
	}
	void i18n.changeLanguage(locale);
	document.documentElement.lang = locale;
}

void i18n.use(initReactI18next).init({
	resources,
	fallbackLng: 'pl',
	lng: getInitialLocale(),
	ns: [
		'common',
		'errors',
		'auth',
		'landing',
		'news',
		'availability',
		'schedule',
		'employees',
		'positions',
		'settings',
	],
	defaultNS: 'common',
	interpolation: { escapeValue: false },
});
document.documentElement.lang = i18n.resolvedLanguage ?? 'pl';

export type { SupportedLocale };
export { i18n, isSupportedLocale, setLocale, supportedLocales };
