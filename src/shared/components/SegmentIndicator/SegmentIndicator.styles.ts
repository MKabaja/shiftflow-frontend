import type { IndicatorVariant } from './SegmentIndicator.tsx';

type VariantStyle = Record<IndicatorVariant, string>;

const baseStyles: string =
	'pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-bg-offset';

const variantStyles: VariantStyle = {
	raised: 'shadow-nm-raised-sm',
	accent: 'border border-accent/30 shadow-nm-raised',
};

export { baseStyles, variantStyles };
