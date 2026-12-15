import { buildRingDays } from '@/features/landing/lib/buildRingDays.ts';
import { rotateTowardsPointer } from '@/features/landing/lib/rotateTowardsPointer.ts';
import type { SignInRole } from '@/features/landing/model/signInRole.ts';
import { RingBadges } from './RingBadges.tsx';
import { RingDays } from './RingDays.tsx';
import { RingDots } from './RingDots.tsx';
import { RingHand } from './RingHand.tsx';
import { RingHub } from './RingHub.tsx';

type HeroRingProps = {
	role: SignInRole;
};

export function HeroRing({ role }: HeroRingProps) {
	const today = new Date();
	const days = buildRingDays(today);
	const todayDegrees =
		days.find((ringDay) => ringDay.isToday)?.middleDegrees ?? 0;

	return (
		<div
			ref={rotateTowardsPointer}
			aria-hidden={true}
			className="@container aspect-square w-full perspective-[1400px]"
		>
			<div className="relative size-full [transform:rotateX(var(--ring-rotate-x))_rotateY(var(--ring-rotate-y))] transition-transform duration-500 ease-out transform-3d">
				<div className="absolute inset-[2%] rounded-full border border-border-subtle bg-bg-card-auth shadow-nm-floating" />
				<RingDots />
				<RingDays days={days} />
				<RingHand degrees={todayDegrees} />
				<RingBadges role={role} />
				<RingHub
					role={role}
					today={today}
				/>
			</div>
		</div>
	);
}
