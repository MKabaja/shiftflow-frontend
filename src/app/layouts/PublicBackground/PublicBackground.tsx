import {
	accentDotsStyles,
	containerStyles,
	dotsStyles,
	spotlightStyles,
} from './PublicBackground.styles.ts';

export function PublicBackground() {
	return (
		<div
			aria-hidden={true}
			className={containerStyles}
		>
			<div className={dotsStyles} />
			<div className={spotlightStyles}>
				<div className={accentDotsStyles} />
			</div>
		</div>
	);
}
