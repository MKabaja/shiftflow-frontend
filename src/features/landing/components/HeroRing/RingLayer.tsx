import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/helpers/cn.ts';
import { viewBoxSize } from './HeroRing.geometry.ts';

type RingLayerProps = {
	className: string;
	children: ReactNode;
};

const viewBox = `${-viewBoxSize / 2} ${-viewBoxSize / 2} ${viewBoxSize} ${viewBoxSize}`;

export function RingLayer({ className, children }: RingLayerProps) {
	return (
		<svg
			aria-hidden={true}
			viewBox={viewBox}
			className={cn('absolute inset-0 size-full overflow-visible', className)}
		>
			{children}
		</svg>
	);
}
