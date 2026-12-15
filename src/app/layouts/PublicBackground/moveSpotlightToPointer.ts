/**
 * Ref callback for a `spotlight-area` element: overrides `--spot-x` / `--spot-y` (in px) with the mouse position.
 */
export function moveSpotlightToPointer(node: HTMLElement | null) {
	if (!node) return;

	const element = node;
	let frameId = 0;

	function handlePointerMove(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;

		cancelAnimationFrame(frameId);
		frameId = requestAnimationFrame(() => {
			const bounds = element.getBoundingClientRect();
			element.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
			element.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
		});
	}

	function handlePointerLeave() {
		cancelAnimationFrame(frameId);
		element.style.removeProperty('--spot-x');
		element.style.removeProperty('--spot-y');
	}

	element.addEventListener('pointermove', handlePointerMove);
	element.addEventListener('pointerleave', handlePointerLeave);

	return () => {
		cancelAnimationFrame(frameId);
		element.removeEventListener('pointermove', handlePointerMove);
		element.removeEventListener('pointerleave', handlePointerLeave);
	};
}
