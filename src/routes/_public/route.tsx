import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { moveSpotlightToPointer } from '@/app/layouts/PublicBackground/moveSpotlightToPointer.ts';
import { PublicBackground } from '@/app/layouts/PublicBackground/PublicBackground.tsx';
import { getCurrentUser } from '@/features/auth/lib/getCurrentUser.ts';
import { landingPathFor } from '@/features/auth/lib/landingPathFor.ts';
import { LocaleSwitcher } from '@/shared/components/LocaleSwitcher/LocaleSwitcher.tsx';
import { Logo } from '@/shared/components/Logo/Logo.tsx';

export const Route = createFileRoute('/_public')({
	component: PublicLayout,
	beforeLoad: async ({ context }) => {
		const user = await getCurrentUser(context.queryClient);
		if (user) throw redirect({ to: landingPathFor(user) });
	},
});

function PublicLayout() {
	const { t } = useTranslation();
	const year = new Date().getFullYear();

	return (
		<div
			ref={moveSpotlightToPointer}
			className="relative isolate flex min-h-screen flex-col bg-bg-deep spotlight-area"
		>
			<PublicBackground />

			<header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-8 pb-6">
				<Logo size="lg" />
				<LocaleSwitcher />
			</header>

			<main className="flex flex-1 items-center justify-center px-4">
				<Outlet />
			</main>

			<footer className="pb-6 text-center text-body-sm text-text-muted">
				© {year} {t('appName')}
			</footer>
		</div>
	);
}
