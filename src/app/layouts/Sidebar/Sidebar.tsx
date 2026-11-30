import { useMatchRoute } from '@tanstack/react-router';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import type { NavLink } from '@/app/layouts/navigation/navLinks.ts';
import { Avatar } from '@/shared/components/Avatar/Avatar.tsx';
import { Separator } from '@/shared/components/Separator/Separator.tsx';
import { useSidebarStore } from './Sidebar.store.ts';
import {
	footerStyles,
	itemStyles,
	listStyles,
	panelStyles,
	spacerStyles,
	userNameStyles,
	userStyles,
} from './Sidebar.styles.ts';
import { SidebarHeader } from './SidebarHeader.tsx';
import { SidebarNavLink } from './SidebarNavLink.tsx';
import { useSidebarShortcut } from './useSidebarShortcut.ts';

type SidebarProps = {
	links: readonly NavLink[];
	settingsLink: NavLink;
	landingPath: NavLink['to'];
	userName?: string;
	onProfileClick: () => void;
};

function Sidebar({
	links,
	settingsLink,
	landingPath,
	userName,
	onProfileClick,
}: SidebarProps) {
	const { t } = useTranslation();
	const matchRoute = useMatchRoute();
	const isOpen = useSidebarStore((state) => state.isOpen);
	const panelId = useId();
	useSidebarShortcut();

	const activeLink = [...links, settingsLink].find(({ to }) =>
		matchRoute({ to }),
	);

	return (
		<div
			data-open={isOpen}
			className={spacerStyles}
		>
			<div
				id={panelId}
				className={panelStyles}
			>
				<SidebarHeader
					landingPath={landingPath}
					panelId={panelId}
				/>

				<nav aria-label={t('nav.label')}>
					<ul className={listStyles}>
						{links.map((link) => (
							<li
								className={itemStyles}
								key={link.to}
							>
								<SidebarNavLink
									link={link}
									isActive={link.to === activeLink?.to}
								/>
							</li>
						))}
					</ul>
				</nav>

				<div className={footerStyles}>
					<Separator />

					<div className={itemStyles}>
						<SidebarNavLink
							link={settingsLink}
							isActive={settingsLink.to === activeLink?.to}
						/>
					</div>

					<div className={userStyles}>
						<Avatar
							name={userName}
							label={t('profile.openLabel', { ns: 'auth' })}
							size="sm"
							onClick={onProfileClick}
						/>

						{userName && <span className={userNameStyles}>{userName}</span>}
					</div>
				</div>
			</div>
		</div>
	);
}

export type { SidebarProps };
export { Sidebar };
