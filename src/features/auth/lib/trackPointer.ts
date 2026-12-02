/**
 * Ref callback that exposes the mouse position relative to the element as the
 * `--mx` / `--my` CSS variables (in px); touch and pen input are ignored.
 */
export function trackPointer(node: HTMLElement | null) {
	if (!node) return;

	const element = node;
	let frameId = 0;

	function handlePointerMove(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;

		cancelAnimationFrame(frameId);
		frameId = requestAnimationFrame(() => {
			const bounds = element.getBoundingClientRect();
			element.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
			element.style.setProperty('--my', `${event.clientY - bounds.top}px`);
		});
	}

	function handlePointerLeave() {
		cancelAnimationFrame(frameId);
		element.style.removeProperty('--mx');
		element.style.removeProperty('--my');
	}

	element.addEventListener('pointermove', handlePointerMove);
	element.addEventListener('pointerleave', handlePointerLeave);

	return () => {
		cancelAnimationFrame(frameId);
		element.removeEventListener('pointermove', handlePointerMove);
		element.removeEventListener('pointerleave', handlePointerLeave);
	};
}
