import logoMarkUrl from '@/shared/assets/LogoMark.svg';
import {
	baseStyles,
	flowStyles,
	markSizeStyles,
	markStyles,
	shiftStyles,
	textSizeStyles,
	wordmarkStyles,
} from '@/shared/components/Logo/Logo.styles.ts';
import { cn } from '@/shared/lib/helpers/cn.ts';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';
type LogoVariant = 'wordmark' | 'icon';

type LogoProps = {
	size: LogoSize;
	className?: string;
	variant?: LogoVariant;
};

function Logo({ size, className, variant = 'wordmark' }: LogoProps) {
	const isWordmark = variant === 'wordmark';

	return (
		<span className={cn(baseStyles, textSizeStyles[size], className)}>
			<img
				src={logoMarkUrl}
				alt={isWordmark ? '' : 'ShiftFlow'}
				className={cn(markStyles, markSizeStyles[size])}
			/>

			{isWordmark && (
				<span className={wordmarkStyles}>
					<span className={shiftStyles}>Shift</span>
					<span className={flowStyles}>Flow</span>
				</span>
			)}
		</span>
	);
}

export type { LogoSize, LogoVariant };
export { Logo };
