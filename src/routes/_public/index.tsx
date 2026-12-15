import { createFileRoute } from '@tanstack/react-router';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HeroRing } from '@/features/landing/components/HeroRing/HeroRing.tsx';
import { LandingContent } from '@/features/landing/components/LandingContent/LandingContent.tsx';
import {
	entranceVariants,
	introItemCount,
} from '@/features/landing/lib/entranceAnimation.ts';
import type { SignInRole } from '@/features/landing/model/signInRole.ts';

export const Route = createFileRoute('/_public/')({
	component: LandingPage,
});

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
