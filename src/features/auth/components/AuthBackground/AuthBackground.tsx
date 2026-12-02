export function AuthBackground() {
	return (
		<div
			aria-hidden={true}
			className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [--dot-cell:22px] [--spot-radius:300px]"
		>
			<div className="absolute -inset-(--dot-cell) animate-dot-drift dot-grid motion-reduce:animate-none" />
			<div className="absolute inset-0 spotlight-mask">
				<div className="absolute -inset-(--dot-cell) animate-dot-drift dot-grid-accent motion-reduce:animate-none" />
			</div>
		</div>
	);
}
