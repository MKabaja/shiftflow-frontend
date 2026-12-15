import { config } from '@/shared/lib/config/config.ts';

type Rotation = {
	xDegrees: number;
	yDegrees: number;
};

const { maxDegrees, reachPixels } = config.heroRingRotation;
const flatRotation: Rotation = { xDegrees: 0, yDegrees: 0 };

/**
 * Ref callback that turns the element towards a mouse hovering over it or close to its edges through the
 * `--ring-rotate-x` / `--ring-rotate-y` CSS variables (in deg); farther away, outside the window or with reduced
 * motion it stays flat.
 */
export function rotateTowardsPointer(node: HTMLElement | null) {
	if (!node) return;

	const element = node;
	const ownerDocument = element.ownerDocument;
	let frameId = 0;

	applyRotation(element, flatRotation);
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	function handlePointerMove(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;

		cancelAnimationFrame(frameId);
		frameId = requestAnimationFrame(() => {
			applyRotation(
				element,
				getRotationTowards(event, element.getBoundingClientRect()),
			);
		});
	}

	function handlePointerOut(event: PointerEvent) {
		if (event.relatedTarget !== null) return;

		cancelAnimationFrame(frameId);
		applyRotation(element, flatRotation);
	}

	ownerDocument.addEventListener('pointermove', handlePointerMove);
	ownerDocument.addEventListener('pointerout', handlePointerOut);

	return () => {
		cancelAnimationFrame(frameId);
		ownerDocument.removeEventListener('pointermove', handlePointerMove);
		ownerDocument.removeEventListener('pointerout', handlePointerOut);
	};
}

function getRotationTowards(pointer: PointerEvent, bounds: DOMRect): Rotation {
	const isWithinReach =
		pointer.clientX >= bounds.left - reachPixels &&
		pointer.clientX <= bounds.right + reachPixels &&
		pointer.clientY >= bounds.top - reachPixels &&
		pointer.clientY <= bounds.bottom + reachPixels;
	if (!isWithinReach) return flatRotation;

	const offsetX = (pointer.clientX - bounds.left) / bounds.width - 0.5;
	const offsetY = (pointer.clientY - bounds.top) / bounds.height - 0.5;

	return {
		xDegrees: -clampUnit(offsetY * 2) * maxDegrees,
		yDegrees: clampUnit(offsetX * 2) * maxDegrees,
	};
}

function clampUnit(offset: number) {
	return Math.min(1, Math.max(-1, offset));
}

function applyRotation(element: HTMLElement, rotation: Rotation) {
	element.style.setProperty('--ring-rotate-x', `${rotation.xDegrees}deg`);
	element.style.setProperty('--ring-rotate-y', `${rotation.yDegrees}deg`);
}
