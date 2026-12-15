import { format } from 'date-fns';
import type { ParseKeys } from 'i18next';
import { type CSSProperties, useId } from 'react';
import { useTranslation } from 'react-i18next';
import {
	buildRingDays,
	type RingDay,
} from '@/features/landing/lib/buildRingDays.ts';
import {
	buildArcPath,
	getPointOnCircle,
} from '@/features/landing/lib/circleGeometry.ts';
import { rotateTowardsPointer } from '@/features/landing/lib/rotateTowardsPointer.ts';
import type { SignInRole } from '@/features/landing/model/signInRole.ts';
import { getDateFnsLocale } from '@/shared/i18n/getDateFnsLocale.ts';
import { cn } from '@/shared/lib/helpers/cn.ts';

type PositionBadge = {
	code: string;
	color: string;
};

type BadgeStyle = CSSProperties & Record<'--position-color', string>;

type LiftVariable = '--lift-x' | '--lift-y';
type LiftStyle = CSSProperties & Record<LiftVariable, string>;

type RingContent = {
	statusKey: ParseKeys<'landing'>;
	captionKey: ParseKeys<'landing'>;
	isPublished: boolean;
	highlightedCode: string | null;
	badgeTurnSteps: number;
};

type BadgeTurnStyle = CSSProperties & Record<'--badge-turn', string>;

type RingContentByRole = Record<SignInRole, RingContent>;

type HeroRingProps = {
	role: SignInRole;
};

const viewBox = '-200 -200 400 400';
const viewBoxSize = 400;
const dotsRadius = 188;
const daysRadius = 160;
const dayLabelRadius = 140;
const badgeRadius = 102;
const handTipRadius = 160;
const dayGapDegrees = 1.6;
const dayLiftDistance = 5;

const positionBadges: readonly PositionBadge[] = [
	{ code: 'B', color: '#FFF200' },
	{ code: 'WR', color: '#D5E4FF' },
	{ code: 'WS', color: '#9CC8FF' },
	{ code: 'PW', color: '#7DB7FF' },
	{ code: 'K', color: '#DFA97A' },
	{ code: 'SR', color: '#E9C7FF' },
	{ code: 'TGT', color: '#87F875' },
];

const ringContentByRole: RingContentByRole = {
	manager: {
		statusKey: 'ring.draft',
		captionKey: 'ring.rulesChecked',
		isPublished: false,
		highlightedCode: null,
		badgeTurnSteps: 0,
	},
	employee: {
		statusKey: 'ring.published',
		captionKey: 'ring.yourSchedule',
		isPublished: true,
		highlightedCode: 'B',
		badgeTurnSteps: 2,
	},
};

export function HeroRing({ role }: HeroRingProps) {
	const { t, i18n } = useTranslation('landing');
	const ringContent = ringContentByRole[role];
	const badgeTurnStyle: BadgeTurnStyle = {
		'--badge-turn': `${(ringContent.badgeTurnSteps * 360) / positionBadges.length}deg`,
	};
	const handGradientId = useId();
	const today = new Date();
	const locale = getDateFnsLocale(i18n.resolvedLanguage ?? '');
	const days = buildRingDays(today);
	const todaySegment = days.find((ringDay) => ringDay.isToday);
	const handTip = getPointOnCircle(
		handTipRadius,
		todaySegment ? middleDegrees(todaySegment) : 0,
	);

	return (
		<div
			ref={rotateTowardsPointer}
			aria-hidden={true}
			className="@container aspect-square w-full perspective-[1400px]"
		>
			<div className="relative size-full [transform:rotateX(var(--ring-rotate-x))_rotateY(var(--ring-rotate-y))] transition-transform duration-500 ease-out transform-3d">
				<div className="absolute inset-[2%] rounded-full border border-border-subtle bg-bg-card-auth shadow-nm-floating" />

				<svg
					aria-hidden={true}
					viewBox={viewBox}
					className="absolute inset-0 size-full translate-z-[10px] overflow-visible"
				>
					<circle
						r={dotsRadius}
						fill="none"
						strokeWidth={2.4}
						strokeLinecap="round"
						strokeDasharray="0.5 11"
						className="origin-center animate-[spin_180s_linear_infinite] stroke-accent/40 transform-fill motion-reduce:animate-none"
					/>
				</svg>

				<svg
					aria-hidden={true}
					viewBox={viewBox}
					className="absolute inset-0 size-full translate-z-[26px] overflow-visible"
				>
					<circle
						r={daysRadius}
						fill="none"
						strokeWidth={30}
						className="stroke-bg-inset"
					/>
					{days.map((ringDay) => {
						const lift = getPointOnCircle(
							dayLiftDistance,
							middleDegrees(ringDay),
						);
						const liftStyle: LiftStyle = {
							'--lift-x': `${lift.x}px`,
							'--lift-y': `${lift.y}px`,
						};

						return (
							<path
								key={ringDay.day}
								d={buildArcPath({
									radius: daysRadius,
									startDegrees: ringDay.startDegrees + dayGapDegrees / 2,
									endDegrees: ringDay.endDegrees - dayGapDegrees / 2,
								})}
								fill="none"
								strokeWidth={14}
								style={liftStyle}
								className={dayStrokeClass(ringDay)}
							/>
						);
					})}
					{days
						.filter((ringDay) => ringDay.isLabeled)
						.map((ringDay) => {
							const labelPoint = getPointOnCircle(
								dayLabelRadius,
								middleDegrees(ringDay),
							);

							return (
								<text
									key={ringDay.day}
									x={labelPoint.x}
									y={labelPoint.y}
									textAnchor="middle"
									dominantBaseline="central"
									className="fill-text-muted font-display text-[11px] font-semibold"
								>
									{ringDay.day}
								</text>
							);
						})}
				</svg>

				<svg
					aria-hidden={true}
					viewBox={viewBox}
					className="pointer-events-none absolute inset-0 size-full translate-z-[40px] overflow-visible"
				>
					<defs>
						<linearGradient
							id={handGradientId}
							gradientUnits="userSpaceOnUse"
							x1={0}
							y1={0}
							x2={handTip.x}
							y2={handTip.y}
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
						x2={handTip.x}
						y2={handTip.y}
						stroke={`url(#${handGradientId})`}
						strokeWidth={2}
						strokeLinecap="round"
					/>
					<circle
						cx={handTip.x}
						cy={handTip.y}
						r={5}
						className="fill-accent-light drop-shadow-glow-accent"
					/>
				</svg>

				<div
					style={badgeTurnStyle}
					className="pointer-events-none absolute inset-0 translate-z-[58px] rotate-(--badge-turn) transition-[rotate] duration-700 ease-in-out motion-reduce:transition-none"
				>
					{positionBadges.map((badge, index) => {
						const badgePoint = getPointOnCircle(
							badgeRadius,
							((index + 0.5) * 360) / positionBadges.length,
						);
						const badgeStyle: BadgeStyle = {
							left: toPercent(badgePoint.x),
							top: toPercent(badgePoint.y),
							'--position-color': badge.color,
						};

						return (
							<span
								key={badge.code}
								style={badgeStyle}
								className={cn(
									'absolute grid size-[10cqi] -translate-x-1/2 -translate-y-1/2 -rotate-(--badge-turn) place-items-center rounded-[28%] border-[1.5px] border-(--position-color) bg-bg-card font-display text-[2.6cqi] font-semibold text-(--position-color) shadow-nm-raised-sm transition-[rotate,opacity] duration-700 ease-in-out motion-reduce:transition-none',
									isDimmed(badge, ringContent) && 'opacity-25',
								)}
							>
								{badge.code}
							</span>
						);
					})}
				</div>

				<div className="absolute top-[31%] left-[31%] flex size-[38%] translate-z-[86px] flex-col items-center justify-center gap-[1.2cqi] rounded-full border border-border bg-bg-card text-center shadow-nm-raised-lg">
					<span className="text-[max(10px,2.4cqi)] font-semibold tracking-[0.14em] text-text-muted uppercase">
						{format(today, 'yyyy')}
					</span>
					<span className="font-display text-[6.5cqi] leading-none font-semibold tracking-tight text-accent capitalize">
						{format(today, 'LLLL', { locale })}
					</span>
					<span
						className={cn(
							'rounded-full border px-[2cqi] py-[0.6cqi] text-[max(10px,2.4cqi)] font-medium transition-colors duration-500',
							ringContent.isPublished
								? 'border-accent/40 text-accent-light'
								: 'border-border text-text-secondary',
						)}
					>
						{t(ringContent.statusKey)}
					</span>
					<span className="text-[max(10px,2.4cqi)] text-text-muted">
						{t(ringContent.captionKey)}
					</span>
				</div>
			</div>
		</div>
	);
}

function dayStrokeClass(ringDay: RingDay) {
	return cn(
		'transition-[translate,stroke,filter] duration-200 ease-out hover:drop-shadow-lg motion-safe:hover:translate-x-(--lift-x) motion-safe:hover:translate-y-(--lift-y)',
		ringDay.isWeekend
			? 'stroke-bg-elevated hover:stroke-text-disabled'
			: 'stroke-text-disabled hover:stroke-text-muted',
		ringDay.isToday &&
			'stroke-accent drop-shadow-glow-accent hover:stroke-accent',
	);
}

function isDimmed(badge: PositionBadge, ringContent: RingContent) {
	return (
		ringContent.highlightedCode !== null &&
		badge.code !== ringContent.highlightedCode
	);
}

function middleDegrees(ringDay: RingDay) {
	return (ringDay.startDegrees + ringDay.endDegrees) / 2;
}

function toPercent(viewBoxCoordinate: number) {
	return `${50 + (viewBoxCoordinate / viewBoxSize) * 100}%`;
}
