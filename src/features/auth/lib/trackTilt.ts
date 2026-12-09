import { config } from '@/shared/lib/config/config.ts';

type Tilt = {
	xDegrees: number;
	yDegrees: number;
};

const { maxDegrees, reachPixels, restXDegrees, restYDegrees } =
	config.heroRingTilt;
const restTilt: Tilt = { xDegrees: restXDegrees, yDegrees: restYDegrees };

/**
 * Ref callback that turns the element towards a mouse hovering over it or close to its edges through the
 * `--rx` / `--ry` CSS variables (in deg); farther away, outside the window or with reduced motion it keeps
 * the resting tilt.
 */
export function trackTilt(node: HTMLElement | null) {
	if (!node) return;

	const element = node;
	const ownerDocument = element.ownerDocument;
	let frameId = 0;

	applyTilt(element, restTilt);
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	function handlePointerMove(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;

		cancelAnimationFrame(frameId);
		frameId = requestAnimationFrame(() => {
			applyTilt(element, tiltTowards(event, element.getBoundingClientRect()));
		});
	}

	function handlePointerOut(event: PointerEvent) {
		if (event.relatedTarget !== null) return;

		cancelAnimationFrame(frameId);
		applyTilt(element, restTilt);
	}

	ownerDocument.addEventListener('pointermove', handlePointerMove);
	ownerDocument.addEventListener('pointerout', handlePointerOut);

	return () => {
		cancelAnimationFrame(frameId);
		ownerDocument.removeEventListener('pointermove', handlePointerMove);
		ownerDocument.removeEventListener('pointerout', handlePointerOut);
	};
}

function tiltTowards(pointer: PointerEvent, bounds: DOMRect): Tilt {
	const isWithinReach =
		pointer.clientX >= bounds.left - reachPixels &&
		pointer.clientX <= bounds.right + reachPixels &&
		pointer.clientY >= bounds.top - reachPixels &&
		pointer.clientY <= bounds.bottom + reachPixels;
	if (!isWithinReach) return restTilt;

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

function applyTilt(element: HTMLElement, tilt: Tilt) {
	element.style.setProperty('--rx', `${tilt.xDegrees}deg`);
	element.style.setProperty('--ry', `${tilt.yDegrees}deg`);
}
