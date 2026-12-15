import { motion, useReducedMotion } from 'motion/react';
import { baseStyles, variantStyles } from './SegmentIndicator.styles.ts';

type IndicatorVariant = 'raised' | 'accent';

type SegmentIndicatorProps = {
	layoutId: string;
	variant?: IndicatorVariant;
};

/**
 * Caret that slides between the items of a segmented control.
 *
 * Render it only inside the active item styled with `segmentItemStyles`;
 * `layoutId` must be unique per control instance.
 */
function SegmentIndicator({
	layoutId,
	variant = 'raised',
}: SegmentIndicatorProps) {
	const shouldReduceMotion = useReducedMotion();

	return (
		<motion.span
			aria-hidden={true}
			layoutId={layoutId}
			transition={
				shouldReduceMotion
					? { duration: 0 }
					: { type: 'spring', stiffness: 400, damping: 32 }
			}
			className={`${baseStyles} ${variantStyles[variant]}`}
		/>
	);
}

export type { IndicatorVariant };
export { SegmentIndicator };
