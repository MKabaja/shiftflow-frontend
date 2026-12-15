type Arc = {
	radius: number;
	startDegrees: number;
	endDegrees: number;
};

type Point = {
	x: number;
	y: number;
};

/**
 * Builds the SVG path `d` of a clockwise arc, up to 180° long, on a circle centred at the origin, with 0° at
 * 12 o'clock.
 */
function buildArcPath({ radius, startDegrees, endDegrees }: Arc): string {
	const start = getPointOnCircle(radius, startDegrees);
	const end = getPointOnCircle(radius, endDegrees);

	return `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y}`;
}

/**
 * Returns the point on a circle centred at the origin, with 0° at 12 o'clock and angles growing clockwise.
 */
function getPointOnCircle(radius: number, degrees: number): Point {
	const radians = (degrees * Math.PI) / 180;

	return {
		x: roundToHundredths(radius * Math.sin(radians)),
		y: roundToHundredths(-radius * Math.cos(radians)),
	};
}

function roundToHundredths(value: number) {
	return Math.round(value * 100) / 100;
}

export { buildArcPath, getPointOnCircle };
