import { focusStyles } from '@/shared/lib/styles/focusStyles.ts';

const segmentTrackStyles: string =
	'flex items-center gap-1 bg-bg-inset p-1 shadow-nm-inset';

const segmentItemStyles: string = `relative isolate inline-flex items-center justify-center gap-2 transition-colors duration-200 ${focusStyles}`;

export { segmentItemStyles, segmentTrackStyles };
