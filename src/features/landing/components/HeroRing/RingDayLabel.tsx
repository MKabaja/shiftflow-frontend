import type { RingDay } from '@/features/landing/lib/buildRingDays.ts';
import { getPointOnCircle } from '@/features/landing/lib/circleGeometry.ts';

type RingDayLabelProps = {
	ringDay: RingDay;
};

const labelRadius = 140;

export function RingDayLabel({ ringDay }: RingDayLabelProps) {
	const { x, y } = getPointOnCircle(labelRadius, ringDay.middleDegrees);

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
