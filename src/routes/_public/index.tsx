import { createFileRoute, type LinkProps } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import { Check } from 'lucide-react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CtaLink } from '@/features/auth/components/CtaLink/CtaLink.tsx';
import { HeroRing } from '@/features/auth/components/HeroRing/HeroRing.tsx';
import {
	RoleSelector,
	type SignInRole,
	signInRoles,
} from '@/features/auth/components/RoleSelector/RoleSelector.tsx';
import { config } from '@/shared/lib/config/config.ts';
import { cn } from '@/shared/lib/helpers/cn.ts';

export const Route = createFileRoute('/_public/')({
	component: LandingPage,
});

type RoleContent = {
	to: LinkProps['to'];
	pointKeys: readonly ParseKeys<'auth'>[];
};

type ContentByRole = Record<SignInRole, RoleContent>;

const contentByRole: ContentByRole = {
	manager: {
		to: '/login',
		pointKeys: [
			'landing.manager.points.plan',
			'landing.manager.points.availability',
			'landing.manager.points.publish',
		],
	},
	employee: {
		to: '/login-pin',
		pointKeys: [
			'landing.employee.points.shifts',
			'landing.employee.points.availability',
			'landing.employee.points.changes',
		],
	},
};

const { durationSeconds, stepSeconds, offsetYPixels } = config.landingEntrance;

const entranceVariants: Variants = {
	hidden: { opacity: 0, y: offsetYPixels },
	visible: (order: number) => ({
		opacity: 1,
		y: 0,
		transition: {
			duration: durationSeconds,
			ease: 'easeOut',
			delay: order * stepSeconds,
		},
	}),
};

const introItemCount = 3;

function LandingPage() {
	const { i18n } = useTranslation();
	const shouldReduceMotion = useReducedMotion();
	const [role, setRole] = useState<SignInRole>('manager');

	return (
		<div className="grid w-full max-w-6xl items-center gap-16 py-8 lg:grid-cols-2">
			<LandingContent
				key={i18n.resolvedLanguage}
				role={role}
				onRoleChange={setRole}
			/>
			<motion.div
				variants={entranceVariants}
				custom={introItemCount}
				initial={shouldReduceMotion ? false : 'hidden'}
				animate="visible"
				className="hidden w-full max-w-md justify-self-center lg:block"
			>
				<HeroRing role={role} />
			</motion.div>
		</div>
	);
}

type LandingContentProps = {
	role: SignInRole;
	onRoleChange: (role: SignInRole) => void;
};

function LandingContent({ role, onRoleChange }: LandingContentProps) {
	const { t } = useTranslation('auth');
	const shouldReduceMotion = useReducedMotion();
	const [hasChangedRole, setHasChangedRole] = useState(false);

	const roleOrderOffset = hasChangedRole ? 0 : introItemCount;
	const ctaOrder = roleOrderOffset + 1 + contentByRole[role].pointKeys.length;

	function changeRole(nextRole: SignInRole) {
		onRoleChange(nextRole);
		setHasChangedRole(true);
	}

	return (
		<motion.div
			initial={shouldReduceMotion ? false : 'hidden'}
			animate="visible"
			className="flex max-w-xl flex-col gap-7"
		>
			<div className="flex flex-col gap-4">
				<motion.h1
					variants={entranceVariants}
					custom={0}
					className="text-display-hero"
				>
					<span className="block">{t('landing.headingLead')}</span>
					<span className="block w-fit bg-linear-to-r from-accent-light via-accent to-text-muted bg-clip-text pb-[0.12em] text-transparent forced-colors:text-[CanvasText]">
						{t('landing.headingAccent')}
					</span>
				</motion.h1>
				<motion.p
					variants={entranceVariants}
					custom={1}
					className="max-w-md text-body-lg text-text-secondary"
				>
					{t('landing.lead')}
				</motion.p>
			</div>

			<motion.div
				variants={entranceVariants}
				custom={2}
			>
				<RoleSelector
					value={role}
					onChange={changeRole}
				/>
			</motion.div>

			<Fragment key={role}>
				<div className="grid">
					{signInRoles.map((panelRole) => (
						<div
							key={panelRole}
							className={cn(
								'col-start-1 row-start-1 flex flex-col gap-3.5',
								panelRole !== role && 'invisible',
							)}
						>
							<motion.p
								variants={entranceVariants}
								custom={roleOrderOffset}
								className="text-body-md text-text-primary"
							>
								{t(`landing.${panelRole}.description`)}
							</motion.p>
							<ul className="flex flex-col gap-2.5">
								{contentByRole[panelRole].pointKeys.map((pointKey, index) => (
									<motion.li
										key={pointKey}
										variants={entranceVariants}
										custom={roleOrderOffset + 1 + index}
										className="flex items-center gap-3 text-body-md text-text-secondary"
									>
										<span className="grid size-5.5 shrink-0 place-items-center rounded-md bg-bg-card-auth text-accent shadow-nm-raised-sm">
											<Check
												className="size-3"
												strokeWidth={3}
												aria-hidden={true}
											/>
										</span>
										{t(pointKey)}
									</motion.li>
								))}
							</ul>
						</div>
					))}
				</div>

				<motion.div
					variants={entranceVariants}
					custom={ctaOrder}
					className="self-start"
				>
					<CtaLink to={contentByRole[role].to}>
						{t(`landing.${role}.cta`)}
					</CtaLink>
				</motion.div>
			</Fragment>
		</motion.div>
	);
}
