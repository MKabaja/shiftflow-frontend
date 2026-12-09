export const config = {
	apiUrl: '/api',
	isDev: import.meta.env.DEV,
	pinLength: 4,
	passwordMinLength: 6,
	latestNewsLimit: 10,
	relativeDateLimitDays: 2,
	desktopMediaQuery: '(min-width: 48rem)',
	staleTime: {
		auth: 5 * 60_000,
		default: 30_000,
	},
	storageKeys: {
		sidebar: 'shiftflow.sidebar',
		locale: 'shiftflow.locale',
	},
	landingEntrance: {
		durationSeconds: 0.4,
		stepSeconds: 0.07,
		offsetYPixels: 12,
	},
	ctaMagnet: {
		pullRatio: 0.08,
		maxOffsetPixels: 2,
		spring: { stiffness: 200, damping: 15 },
	},
	heroRingTilt: {
		maxDegrees: 12,
		reachPixels: 30,
		restXDegrees: 8,
		restYDegrees: -10,
	},
	sidebarShortcut: {
		code: 'KeyB',
		ariaKeyShortcuts: 'Control+B Meta+B',
	},
} as const;
