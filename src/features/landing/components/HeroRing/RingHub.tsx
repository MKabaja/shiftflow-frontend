import { format } from 'date-fns';
import type { ParseKeys } from 'i18next';
import { useTranslation } from 'react-i18next';
import type { SignInRole } from '@/features/landing/model/signInRole.ts';
import { getDateFnsLocale } from '@/shared/i18n/getDateFnsLocale.ts';
import { cn } from '@/shared/lib/helpers/cn.ts';

type RingHubProps = {
	role: SignInRole;
	today: Date;
};

type ScheduleState = {
	statusKey: ParseKeys<'landing'>;
	captionKey: ParseKeys<'landing'>;
	isPublished: boolean;
};

type ScheduleStateByRole = Record<SignInRole, ScheduleState>;

const scheduleStateByRole: ScheduleStateByRole = {
	manager: {
		statusKey: 'ring.draft',
		captionKey: 'ring.rulesChecked',
		isPublished: false,
	},
	employee: {
		statusKey: 'ring.published',
		captionKey: 'ring.yourSchedule',
		isPublished: true,
	},
};

export function RingHub({ role, today }: RingHubProps) {
	const { t, i18n } = useTranslation('landing');
	const { statusKey, captionKey, isPublished } = scheduleStateByRole[role];
	const locale = getDateFnsLocale(i18n.resolvedLanguage ?? '');

	return (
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
					isPublished
						? 'border-accent/40 text-accent-light'
						: 'border-border text-text-secondary',
				)}
			>
				{t(statusKey)}
			</span>
			<span className="text-[max(10px,2.4cqi)] text-text-muted">
				{t(captionKey)}
			</span>
		</div>
	);
}
