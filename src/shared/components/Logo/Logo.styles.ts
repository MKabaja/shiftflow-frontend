import type { LogoSize } from './Logo.tsx';

type SizeScale = Record<LogoSize, string>;

const markSizeStyles: SizeScale = {
	sm: 'size-5',
	md: 'size-7',
	lg: 'size-10',
	xl: 'size-12',
};

const textSizeStyles: SizeScale = {
	sm: 'text-display-sm gap-1.5',
	md: 'text-display-md gap-2',
	lg: 'text-display-lg gap-2.5',
	xl: 'text-display-xl gap-3',
};

const baseStyles: string =
	'font-brand inline-flex shrink-0 items-center whitespace-nowrap select-none';

const markStyles: string = 'shrink-0';

const wordmarkStyles: string =
	'from-brand-grey-dark to-brand-grey to-35% bg-linear-to-b bg-clip-text pr-[0.1em] text-transparent';

const shiftStyles: string = 'font-bold uppercase';

const flowStyles: string = 'ml-[0.1em] text-[0.7em] font-medium italic';

export {
	baseStyles,
	flowStyles,
	markSizeStyles,
	markStyles,
	shiftStyles,
	textSizeStyles,
	wordmarkStyles,
};
