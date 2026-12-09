import { pointOnCircle } from '@/features/auth/lib/pointOnCircle.ts';

type Arc = {
	radius: number;
	startDegrees: number;
	endDegrees: number;
};

/**
 * Builds the SVG path `d` of a clockwise arc on a circle centred at the origin, with 0° at 12 o'clock.
 */
export function arcPath({ radius, startDegrees, endDegrees }: Arc): string {
	const start = pointOnCircle(radius, startDegrees);
	const end = pointOnCircle(radius, endDegrees);
	const largeArcFlag = endDegrees - startDegrees > 180 ? 1 : 0;

	return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
}
