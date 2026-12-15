import type { Variants } from 'motion/react';
import { config } from '@/shared/lib/config/config.ts';

const { durationSeconds, stepSeconds, offsetYPixels } = config.landingEntrance;

const introItemCount = 3;

/**
 * Fade-and-rise entrance; pass the element's place in the sequence (0 = first) through Motion's `custom` prop.
 */
const entranceVariants: Variants = {
	hidden: { opacity: 0, y: offsetYPixels },
	visible: (order: number) => ({
		opacity: 1,
		y: 0,
		transition: {
			duration: durationSeconds,
			ease: 'easeOut',
			delay: order * stepSeconds,
		},
	}),
};

export { entranceVariants, introItemCount };
