import { Briefcase, CircleUser, type LucideIcon } from 'lucide-react';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { SegmentIndicator } from '@/shared/components/SegmentIndicator/SegmentIndicator.tsx';
import { cn } from '@/shared/lib/helpers/cn.ts';
import {
	segmentItemStyles,
	segmentTrackStyles,
} from '@/shared/lib/styles/segmentedStyles.ts';

type SignInRole = 'manager' | 'employee';
type IconByRole = Record<SignInRole, LucideIcon>;

type RoleSelectorProps = {
	value: SignInRole;
	onChange: (role: SignInRole) => void;
};

const signInRoles: readonly SignInRole[] = ['manager', 'employee'];

const iconByRole: IconByRole = {
	manager: Briefcase,
	employee: CircleUser,
};

function RoleSelector({ value, onChange }: RoleSelectorProps) {
	const { t } = useTranslation('auth');
	const groupName = useId();
	const indicatorId = useId();

	return (
		<fieldset>
			<legend className="mb-3 text-overline text-text-muted uppercase">
				{t('landing.roleLegend')}
			</legend>
			<div className={cn(segmentTrackStyles, 'grid grid-cols-2 rounded-2xl')}>
				{signInRoles.map((role) => {
					const isActive = value === role;
					const Icon = iconByRole[role];

					return (
						<label
							key={role}
							className={cn(
								segmentItemStyles,
								'min-h-16 cursor-pointer justify-start gap-3 rounded-xl px-3 py-2.5 has-focus-visible:ring-2 has-focus-visible:ring-focus has-focus-visible:ring-offset-3 has-focus-visible:ring-offset-bg-primary has-focus-visible:outline-hidden',
							)}
						>
							<input
								type="radio"
								name={groupName}
								value={role}
								checked={isActive}
								onChange={() => onChange(role)}
								className="sr-only"
							/>
							{isActive && (
								<SegmentIndicator
									layoutId={indicatorId}
									variant="accent"
								/>
							)}
							<span
								className={cn(
									'grid size-10 shrink-0 place-items-center rounded-lg shadow-nm-raised-sm transition-colors duration-200',
									isActive
										? 'bg-accent text-bg-primary'
										: 'bg-bg-card-auth text-text-secondary',
								)}
							>
								<Icon
									className="size-5"
									aria-hidden={true}
								/>
							</span>
							<span className="flex min-w-0 flex-col text-left">
								<span
									className={cn(
										'font-display text-display-sm transition-colors duration-200',
										isActive ? 'text-text-primary' : 'text-text-secondary',
									)}
								>
									{t(`landing.${role}.title`)}
								</span>
								<span className="text-body-xs text-text-muted">
									{t(`landing.${role}.hint`)}
								</span>
							</span>
						</label>
					);
				})}
			</div>
		</fieldset>
	);
}

export type { SignInRole };
export { RoleSelector, signInRoles };
