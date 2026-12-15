import {
	segmentItemStyles,
	segmentTrackStyles,
} from '@/shared/lib/styles/segmentedStyles.ts';

type ItemState = 'active' | 'inactive';
type ItemStateStyle = Record<ItemState, string>;

const containerStyles: string = `${segmentTrackStyles} rounded-xl`;

const itemStyles: string = `${segmentItemStyles} h-9 min-w-11.5 rounded-lg px-3 font-display text-label`;

const itemStateStyles: ItemStateStyle = {
	active: 'text-accent',
	inactive: 'text-text-muted hover:text-text-primary',
};

export { containerStyles, itemStateStyles, itemStyles };
