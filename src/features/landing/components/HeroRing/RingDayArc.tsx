import type { CSSProperties } from 'react';
import type { RingDay } from '@/features/landing/lib/buildRingDays.ts';
import {
	buildArcPath,
	getPointOnCircle,
} from '@/features/landing/lib/circleGeometry.ts';
import { cn } from '@/shared/lib/helpers/cn.ts';
import { ringRadius } from './HeroRing.geometry.ts';

type RingDayArcProps = {
	ringDay: RingDay;
};

type LiftVariable = '--lift-x' | '--lift-y';
type LiftStyle = CSSProperties & Record<LiftVariable, string>;

const gapDegrees = 1.6;
const liftDistance = 5;

export function RingDayArc({ ringDay }: RingDayArcProps) {
	const lift = getPointOnCircle(liftDistance, ringDay.middleDegrees);
	const liftStyle: LiftStyle = {
		'--lift-x': `${lift.x}px`,
		'--lift-y': `${lift.y}px`,
	};

	return (
		<path
			d={buildArcPath({
				radius: ringRadius.days,
				startDegrees: ringDay.startDegrees + gapDegrees / 2,
				endDegrees: ringDay.endDegrees - gapDegrees / 2,
			})}
			fill="none"
			strokeWidth={14}
			style={liftStyle}
			className={cn(
				'transition-[translate,stroke,filter] duration-200 ease-out hover:drop-shadow-lg motion-safe:hover:translate-x-(--lift-x) motion-safe:hover:translate-y-(--lift-y)',
				ringDay.isWeekend
					? 'stroke-bg-elevated hover:stroke-text-disabled'
					: 'stroke-text-disabled hover:stroke-text-muted',
				ringDay.isToday &&
					'stroke-accent drop-shadow-glow-accent hover:stroke-accent',
			)}
		/>
	);
}
