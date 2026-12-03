import { Link, type LinkProps } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { focusStyles } from '@/shared/lib/styles/focusStyles.ts';

type CtaLinkProps = {
	to: LinkProps['to'];
	children: ReactNode;
};

export function CtaLink({ to, children }: CtaLinkProps) {
	return (
		<Link
			to={to}
			className={`group relative isolate inline-flex min-h-13.5 items-center gap-3 self-start rounded-xl bg-accent pr-3 pl-6 font-display text-display-sm text-bg-primary shadow-nm-raised-lg transition-transform duration-200 ease-out before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:opacity-0 before:shadow-glow-accent before:transition-opacity before:duration-300 hover:before:opacity-100 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] ${focusStyles}`}
		>
			{children}
			<span className="grid size-8 place-items-center overflow-hidden rounded-lg bg-bg-primary/12">
				<ArrowRight
					className="col-start-1 row-start-1 size-4 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-[180%]"
					aria-hidden={true}
				/>
				<ArrowRight
					className="col-start-1 row-start-1 size-4 -translate-x-[180%] transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0"
					aria-hidden={true}
				/>
			</span>
		</Link>
	);
}
