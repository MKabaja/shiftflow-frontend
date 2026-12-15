import type { RingDay } from '@/features/landing/lib/buildRingDays.ts';
import { ringRadius } from './HeroRing.geometry.ts';
import { RingDayArc } from './RingDayArc.tsx';
import { RingDayLabel } from './RingDayLabel.tsx';
import { RingLayer } from './RingLayer.tsx';

type RingDaysProps = {
	days: readonly RingDay[];
};

export function RingDays({ days }: RingDaysProps) {
	const labeledDays = days.filter((ringDay) => ringDay.isLabeled);

	return (
		<RingLayer className="translate-z-[26px]">
			<circle
				r={ringRadius.days}
				fill="none"
				strokeWidth={30}
				className="stroke-bg-inset"
			/>
			{days.map((ringDay) => (
				<RingDayArc
					key={ringDay.day}
					ringDay={ringDay}
				/>
			))}
			{labeledDays.map((ringDay) => (
				<RingDayLabel
					key={ringDay.day}
					ringDay={ringDay}
				/>
			))}
		</RingLayer>
	);
}
