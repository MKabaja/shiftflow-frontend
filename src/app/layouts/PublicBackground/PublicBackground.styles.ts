const containerStyles: string =
	'pointer-events-none absolute inset-0 -z-10 overflow-hidden';

const dotsStyles: string =
	'absolute -inset-(--dot-cell) animate-dot-drift dot-grid motion-reduce:animate-none';

const spotlightStyles: string = 'absolute inset-0 spotlight-mask';

const accentDotsStyles: string =
	'absolute -inset-(--dot-cell) animate-dot-drift dot-grid-accent motion-reduce:animate-none';

export { accentDotsStyles, containerStyles, dotsStyles, spotlightStyles };
