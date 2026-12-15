import type { LinkProps } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import { motion, useReducedMotion } from 'motion/react';
import { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CtaLink } from '@/features/landing/components/CtaLink/CtaLink.tsx';
import { RoleSelector } from '@/features/landing/components/RoleSelector/RoleSelector.tsx';
import {
	entranceVariants,
	introItemCount,
} from '@/features/landing/lib/entranceAnimation.ts';
import {
	type SignInRole,
	signInRoles,
} from '@/features/landing/model/signInRole.ts';
import { RolePanel } from './RolePanel.tsx';

type LandingContentProps = {
	role: SignInRole;
	onRoleChange: (role: SignInRole) => void;
};

type RoleContent = {
	to: LinkProps['to'];
	pointKeys: readonly ParseKeys<'landing'>[];
};

type ContentByRole = Record<SignInRole, RoleContent>;

const contentByRole: ContentByRole = {
	manager: {
		to: '/login',
		pointKeys: [
			'manager.points.plan',
			'manager.points.availability',
			'manager.points.publish',
		],
	},
	employee: {
		to: '/login-pin',
		pointKeys: [
			'employee.points.shifts',
			'employee.points.availability',
			'employee.points.changes',
		],
	},
};

export function LandingContent({ role, onRoleChange }: LandingContentProps) {
	const { t } = useTranslation('landing');
	const shouldReduceMotion = useReducedMotion();
	const [hasChangedRole, setHasChangedRole] = useState(false);

	const { to, pointKeys } = contentByRole[role];
	const panelOrder = hasChangedRole ? 0 : introItemCount;
	const ctaOrder = panelOrder + 1 + pointKeys.length;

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
					<span className="block">{t('headingLead')}</span>
					<span className="block w-fit bg-linear-to-r from-accent-light via-accent to-text-muted bg-clip-text pb-[0.12em] text-transparent forced-colors:text-[CanvasText]">
						{t('headingAccent')}
					</span>
				</motion.h1>
				<motion.p
					variants={entranceVariants}
					custom={1}
					className="max-w-md text-body-lg text-text-secondary"
				>
					{t('lead')}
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
						<RolePanel
							key={panelRole}
							role={panelRole}
							pointKeys={contentByRole[panelRole].pointKeys}
							isActive={panelRole === role}
							startOrder={panelOrder}
						/>
					))}
				</div>

				<motion.div
					variants={entranceVariants}
					custom={ctaOrder}
					className="self-start"
				>
					<CtaLink to={to}>{t(`${role}.cta`)}</CtaLink>
				</motion.div>
			</Fragment>
		</motion.div>
	);
}
