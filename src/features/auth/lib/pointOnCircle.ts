type Point = {
	x: number;
	y: number;
};

/**
 * Returns the point on a circle centred at the origin, with 0° at 12 o'clock and angles growing clockwise.
 */
function pointOnCircle(radius: number, degrees: number): Point {
	const radians = (degrees * Math.PI) / 180;

	return {
		x: roundToHundredths(radius * Math.sin(radians)),
		y: roundToHundredths(-radius * Math.cos(radians)),
	};
}

function roundToHundredths(value: number) {
	return Math.round(value * 100) / 100;
}

export type { Point };
export { pointOnCircle };
