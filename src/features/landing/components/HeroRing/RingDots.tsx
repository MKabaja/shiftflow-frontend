import { ringRadius } from './HeroRing.geometry.ts';
import { RingLayer } from './RingLayer.tsx';

export function RingDots() {
	return (
		<RingLayer className="translate-z-[10px]">
			<circle
				r={ringRadius.dots}
				fill="none"
				strokeWidth={2.4}
				strokeLinecap="round"
				strokeDasharray="0.5 11"
				className="origin-center animate-[spin_180s_linear_infinite] stroke-accent/40 transform-fill motion-reduce:animate-none"
			/>
		</RingLayer>
	);
}
