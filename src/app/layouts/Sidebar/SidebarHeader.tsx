import { Link } from '@tanstack/react-router';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { NavLink } from '@/app/layouts/navigation/navLinks.ts';
import { Logo } from '@/shared/components/Logo/Logo.tsx';
import { useSidebarStore } from './Sidebar.store.ts';
import {
	expandButtonStyles,
	expandIconStyles,
	expandMarkStyles,
	headerStyles,
	logoLinkStyles,
	toggleButtonStyles,
} from './Sidebar.styles.ts';

type SidebarHeaderProps = {
	landingPath: NavLink['to'];
};

export function SidebarHeader({ landingPath }: SidebarHeaderProps) {
	const { t } = useTranslation();
	const isOpen = useSidebarStore((state) => state.isOpen);
	const toggle = useSidebarStore((state) => state.toggle);

	if (!isOpen) {
		return (
			<div className={headerStyles}>
				<button
					type="button"
					aria-label={t('sidebar.expand')}
					aria-expanded={false}
					onClick={toggle}
					className={expandButtonStyles}
				>
					<Logo
						variant="icon"
						size="md"
						className={expandMarkStyles}
					/>

					<PanelLeftOpen
						size={20}
						aria-hidden={true}
						className={expandIconStyles}
					/>
				</button>
			</div>
		);
	}

	return (
		<div className={headerStyles}>
			<Link
				to={landingPath}
				className={logoLinkStyles}
			>
				<Logo size="md" />
			</Link>

			<button
				type="button"
				aria-label={t('sidebar.collapse')}
				aria-expanded={true}
				onClick={toggle}
				className={toggleButtonStyles}
			>
				<PanelLeftClose
					size={20}
					aria-hidden={true}
				/>
			</button>
		</div>
	);
}
