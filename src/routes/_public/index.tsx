import { createFileRoute, type LinkProps } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CtaLink } from '@/features/auth/components/CtaLink/CtaLink.tsx';
import {
	RoleSelector,
	type SignInRole,
	signInRoles,
} from '@/features/auth/components/RoleSelector/RoleSelector.tsx';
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

function LandingPage() {
	const { t } = useTranslation('auth');
	const [role, setRole] = useState<SignInRole>('manager');

	return (
		<div className="grid w-full max-w-6xl items-center gap-16 py-8 lg:grid-cols-2">
			<div className="flex max-w-xl flex-col gap-7">
				<div className="flex flex-col gap-4">
					<h1 className="text-display-hero">
						<span className="block">{t('landing.headingLead')}</span>
						<span className="block w-fit bg-linear-to-r from-accent-light via-accent to-text-muted bg-clip-text pb-[0.12em] text-transparent forced-colors:text-[CanvasText]">
							{t('landing.headingAccent')}
						</span>
					</h1>
					<p className="max-w-md text-body-lg text-text-secondary">
						{t('landing.lead')}
					</p>
				</div>

				<RoleSelector
					value={role}
					onChange={setRole}
				/>

				<div className="grid">
					{signInRoles.map((panelRole) => (
						<div
							key={panelRole}
							className={cn(
								'col-start-1 row-start-1 flex flex-col gap-3.5',
								panelRole !== role && 'invisible',
							)}
						>
							<p className="text-body-md text-text-primary">
								{t(`landing.${panelRole}.description`)}
							</p>
							<ul className="flex flex-col gap-2.5">
								{contentByRole[panelRole].pointKeys.map((pointKey) => (
									<li
										key={pointKey}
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
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<CtaLink to={contentByRole[role].to}>
					{t(`landing.${role}.cta`)}
				</CtaLink>
			</div>
		</div>
	);
}
