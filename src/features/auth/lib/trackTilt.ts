import { config } from '@/shared/lib/config/config.ts';

type Tilt = {
	xDegrees: number;
	yDegrees: number;
};

const { maxDegrees, restXDegrees, restYDegrees } = config.heroRingTilt;
const restTilt: Tilt = { xDegrees: restXDegrees, yDegrees: restYDegrees };

/**
 * Ref callback that turns the element towards the mouse anywhere on the page through the `--rx` / `--ry` CSS
 * variables (in deg); with reduced motion, touch or pen input it keeps the resting tilt.
 */
export function trackTilt(node: HTMLElement | null) {
	if (!node) return;

	const element = node;
	const root = element.ownerDocument.documentElement;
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

	function handlePointerLeave() {
		cancelAnimationFrame(frameId);
		applyTilt(element, restTilt);
	}

	root.addEventListener('pointermove', handlePointerMove);
	root.addEventListener('pointerleave', handlePointerLeave);

	return () => {
		cancelAnimationFrame(frameId);
		root.removeEventListener('pointermove', handlePointerMove);
		root.removeEventListener('pointerleave', handlePointerLeave);
	};
}

function tiltTowards(pointer: PointerEvent, bounds: DOMRect): Tilt {
	const offsetX = (pointer.clientX - bounds.left) / bounds.width - 0.5;
	const offsetY = (pointer.clientY - bounds.top) / bounds.height - 0.5;

	return {
		xDegrees: -clampUnit(offsetY) * maxDegrees,
		yDegrees: clampUnit(offsetX) * maxDegrees,
	};
}

function clampUnit(offset: number) {
	return Math.min(1, Math.max(-1, offset));
}

function applyTilt(element: HTMLElement, tilt: Tilt) {
	element.style.setProperty('--rx', `${tilt.xDegrees}deg`);
	element.style.setProperty('--ry', `${tilt.yDegrees}deg`);
}
