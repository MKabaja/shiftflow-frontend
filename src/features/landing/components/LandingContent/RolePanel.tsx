import type { ParseKeys } from 'i18next';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { entranceVariants } from '@/features/landing/lib/entranceAnimation.ts';
import type { SignInRole } from '@/features/landing/model/signInRole.ts';
import { cn } from '@/shared/lib/helpers/cn.ts';

type RolePanelProps = {
	role: SignInRole;
	pointKeys: readonly ParseKeys<'landing'>[];
	isActive: boolean;
	startOrder: number;
};

export function RolePanel({
	role,
	pointKeys,
	isActive,
	startOrder,
}: RolePanelProps) {
	const { t } = useTranslation('landing');

	return (
		<div
			className={cn(
				'col-start-1 row-start-1 flex flex-col gap-3.5',
				!isActive && 'invisible',
			)}
		>
			<motion.p
				variants={entranceVariants}
				custom={startOrder}
				className="text-body-md text-text-primary"
			>
				{t(`${role}.description`)}
			</motion.p>
			<ul className="flex flex-col gap-2.5">
				{pointKeys.map((pointKey, index) => (
					<motion.li
						key={pointKey}
						variants={entranceVariants}
						custom={startOrder + 1 + index}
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
	);
}
