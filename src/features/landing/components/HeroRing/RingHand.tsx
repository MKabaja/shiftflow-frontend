import { useId } from 'react';
import { getPointOnCircle } from '@/features/landing/lib/circleGeometry.ts';
import { ringRadius } from './HeroRing.geometry.ts';
import { RingLayer } from './RingLayer.tsx';

type RingHandProps = {
	degrees: number;
};

export function RingHand({ degrees }: RingHandProps) {
	const gradientId = useId();
	const tip = getPointOnCircle(ringRadius.days, degrees);

	return (
		<RingLayer className="pointer-events-none translate-z-[40px]">
			<defs>
				<linearGradient
					id={gradientId}
					gradientUnits="userSpaceOnUse"
					x1={0}
					y1={0}
					x2={tip.x}
					y2={tip.y}
				>
					<stop
						offset="0%"
						className="[stop-color:var(--color-accent)] [stop-opacity:0]"
					/>
					<stop
						offset="100%"
						className="[stop-color:var(--color-accent)]"
					/>
				</linearGradient>
			</defs>
			<line
				x1={0}
				y1={0}
				x2={tip.x}
				y2={tip.y}
				stroke={`url(#${gradientId})`}
				strokeWidth={2}
				strokeLinecap="round"
			/>
			<circle
				cx={tip.x}
				cy={tip.y}
				r={5}
				className="fill-accent-light drop-shadow-glow-accent"
			/>
		</RingLayer>
	);
}
