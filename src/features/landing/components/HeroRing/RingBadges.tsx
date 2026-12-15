import type { CSSProperties } from 'react';
import { getPointOnCircle } from '@/features/landing/lib/circleGeometry.ts';
import type { SignInRole } from '@/features/landing/model/signInRole.ts';
import { cn } from '@/shared/lib/helpers/cn.ts';
import { viewBoxSize } from './HeroRing.geometry.ts';

type RingBadgesProps = {
	role: SignInRole;
};

type PositionBadge = {
	code: string;
	color: string;
};

type BadgeArrangement = {
	highlightedCode: string | null;
	turnSteps: number;
};

type ArrangementByRole = Record<SignInRole, BadgeArrangement>;

type TurnStyle = CSSProperties & Record<'--badge-turn', string>;
type BadgeStyle = CSSProperties & Record<'--position-color', string>;

const badgesRadius = 102;

const positionBadges: readonly PositionBadge[] = [
	{ code: 'B', color: '#FFF200' },
	{ code: 'WR', color: '#D5E4FF' },
	{ code: 'WS', color: '#9CC8FF' },
	{ code: 'PW', color: '#7DB7FF' },
	{ code: 'K', color: '#DFA97A' },
	{ code: 'SR', color: '#E9C7FF' },
	{ code: 'TGT', color: '#87F875' },
];

const degreesPerBadge = 360 / positionBadges.length;

const arrangementByRole: ArrangementByRole = {
	manager: { highlightedCode: null, turnSteps: 0 },
	employee: { highlightedCode: 'B', turnSteps: 2 },
};

export function RingBadges({ role }: RingBadgesProps) {
	const { highlightedCode, turnSteps } = arrangementByRole[role];
	const turnStyle: TurnStyle = {
		'--badge-turn': `${turnSteps * degreesPerBadge}deg`,
	};

	return (
		<div
			style={turnStyle}
			className="pointer-events-none absolute inset-0 translate-z-[58px] rotate-(--badge-turn) transition-[rotate] duration-700 ease-in-out motion-reduce:transition-none"
		>
			{positionBadges.map(({ code, color }, index) => {
				const center = getPointOnCircle(
					badgesRadius,
					(index + 0.5) * degreesPerBadge,
				);
				const badgeStyle: BadgeStyle = {
					left: toPercent(center.x),
					top: toPercent(center.y),
					'--position-color': color,
				};
				const isDimmed = highlightedCode !== null && code !== highlightedCode;

				return (
					<span
						key={code}
						style={badgeStyle}
						className={cn(
							'absolute grid size-[10cqi] -translate-x-1/2 -translate-y-1/2 -rotate-(--badge-turn) place-items-center rounded-[28%] border-[1.5px] border-(--position-color) bg-bg-card font-display text-[2.6cqi] font-semibold text-(--position-color) shadow-nm-raised-sm transition-[rotate,opacity] duration-700 ease-in-out motion-reduce:transition-none',
							isDimmed && 'opacity-25',
						)}
					>
						{code}
					</span>
				);
			})}
		</div>
	);
}

function toPercent(viewBoxCoordinate: number) {
	return `${50 + (viewBoxCoordinate / viewBoxSize) * 100}%`;
}
