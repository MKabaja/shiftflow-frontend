import { getDate, getDaysInMonth, isWeekend, setDate } from 'date-fns';

type RingDay = {
	day: number;
	isWeekend: boolean;
	isToday: boolean;
	isLabeled: boolean;
	startDegrees: number;
	middleDegrees: number;
	endDegrees: number;
};

const labelEveryDays = 7;

/**
 * Splits the full circle into one equal segment per day of the month containing `today`, day 1 starting at 0°.
 */
function buildRingDays(today: Date): RingDay[] {
	const dayCount = getDaysInMonth(today);
	const todayNumber = getDate(today);
	const degreesPerDay = 360 / dayCount;

	return Array.from({ length: dayCount }, (_, index) => {
		const day = index + 1;

		return {
			day,
			isWeekend: isWeekend(setDate(today, day)),
			isToday: day === todayNumber,
			isLabeled: index % labelEveryDays === 0,
			startDegrees: index * degreesPerDay,
			middleDegrees: (index + 0.5) * degreesPerDay,
			endDegrees: day * degreesPerDay,
		};
	});
}

export type { RingDay };
export { buildRingDays };
