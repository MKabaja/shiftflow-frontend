import type { RingDay } from '@/features/landing/lib/buildRingDays.ts';
import { getPointOnCircle } from '@/features/landing/lib/circleGeometry.ts';
import { ringRadius } from './HeroRing.geometry.ts';

type RingDayLabelProps = {
	ringDay: RingDay;
};

export function RingDayLabel({ ringDay }: RingDayLabelProps) {
	const { x, y } = getPointOnCircle(
		ringRadius.dayLabels,
		ringDay.middleDegrees,
	);

	return (
		<text
			x={x}
			y={y}
			textAnchor="middle"
			dominantBaseline="central"
			className="fill-text-muted font-display text-[11px] font-semibold"
		>
			{ringDay.day}
		</text>
	);
}
