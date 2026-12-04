import { Link, type LinkProps } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useSpring } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';
import { config } from '@/shared/lib/config/config.ts';
import { focusStyles } from '@/shared/lib/styles/focusStyles.ts';

type CtaLinkProps = {
	to: LinkProps['to'];
	children: ReactNode;
};

const { pullRatio, maxOffsetPixels, spring } = config.ctaMagnet;

export function CtaLink({ to, children }: CtaLinkProps) {
	const shouldReduceMotion = useReducedMotion();
	const x = useSpring(0, spring);
	const y = useSpring(0, spring);

	function pullTowardsPointer(event: PointerEvent<HTMLSpanElement>) {
		if (shouldReduceMotion || event.pointerType !== 'mouse') return;

		const bounds = event.currentTarget.getBoundingClientRect();
		const restingLeft = bounds.left - x.get();
		const restingTop = bounds.top - y.get();
		x.set(toPullOffset(event.clientX - restingLeft - bounds.width / 2));
		y.set(toPullOffset(event.clientY - restingTop - bounds.height / 2));
	}

	function release() {
		x.set(0);
		y.set(0);
	}

	return (
		<motion.span
			style={{ x, y }}
			onPointerMove={pullTowardsPointer}
			onPointerLeave={release}
			className="inline-block"
		>
			<Link
				to={to}
				viewTransition={true}
				className={`group inline-flex min-h-13.5 items-center gap-3 rounded-xl bg-linear-to-r from-accent-light via-accent to-accent-dark bg-size-[200%_100%] bg-left pr-3 pl-6 font-display text-display-sm text-bg-primary shadow-nm-raised-lg hover:bg-right motion-safe:[transition:background-position_600ms_ease-out,scale_200ms_ease-out] motion-safe:active:scale-[0.98] ${focusStyles}`}
			>
				{children}
				<span className="grid size-8 place-items-center overflow-hidden rounded-lg bg-bg-primary/12">
					<ArrowRight
						className="col-start-1 row-start-1 size-4 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-[180%]"
						aria-hidden={true}
					/>
					<ArrowRight
						className="col-start-1 row-start-1 size-4 -translate-x-[180%] transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0"
						aria-hidden={true}
					/>
				</span>
			</Link>
		</motion.span>
	);
}

function toPullOffset(distanceFromCenter: number) {
	const offset = distanceFromCenter * pullRatio;
	return Math.max(-maxOffsetPixels, Math.min(maxOffsetPixels, offset));
}
