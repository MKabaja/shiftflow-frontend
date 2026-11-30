import { cn } from '@/shared/lib/helpers/cn.ts';
import { baseStyles, orientationStyles } from './Separator.styles.ts';

type SeparatorOrientation = 'horizontal' | 'vertical';

type SeparatorProps = {
	orientation?: SeparatorOrientation;
	className?: string;
};

function Separator({ orientation = 'horizontal', className }: SeparatorProps) {
	return (
		<hr
			aria-orientation={orientation}
			className={cn(baseStyles, orientationStyles[orientation], className)}
		/>
	);
}

export type { SeparatorOrientation };
export { Separator };
