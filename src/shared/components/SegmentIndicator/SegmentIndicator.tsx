import { motion, useReducedMotion } from 'motion/react';
import { indicatorStyles } from './SegmentIndicator.styles.ts';

type SegmentIndicatorProps = {
	layoutId: string;
};

/**
 * Raised caret that slides between the items of a segmented control.
 *
 * Render it only inside the active item styled with `segmentItemStyles`;
 * `layoutId` must be unique per control instance.
 */
export function SegmentIndicator({ layoutId }: SegmentIndicatorProps) {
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
			className={indicatorStyles}
		/>
	);
}
