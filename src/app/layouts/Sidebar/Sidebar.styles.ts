import { focusStyles } from '@/shared/lib/styles/focusStyles.ts';

const spacerStyles: string =
	'group/sidebar w-sidebar-collapsed shrink-0 transition-[width] duration-[250ms] ease-out data-[open=true]:w-sidebar motion-reduce:transition-none';

const panelStyles: string =
	'bg-bg-nav border-border z-sidebar fixed inset-y-0 left-0 flex w-sidebar-collapsed flex-col gap-6 overflow-hidden border-r px-2 py-6 transition-[width] duration-[250ms] ease-out group-data-[open=true]/sidebar:w-sidebar motion-reduce:transition-none';

const headerStyles: string = 'flex items-center justify-between gap-2';

const logoLinkStyles: string = `flex h-10 shrink-0 items-center rounded-md px-2.5 ${focusStyles}`;

const expandButtonStyles: string = `group/expand relative ${logoLinkStyles}`;

const expandMarkStyles: string =
	'transition-opacity duration-200 group-hover/expand:opacity-0 group-focus-visible/expand:opacity-0 motion-reduce:transition-none';

const expandIconStyles: string =
	'text-text-muted absolute inset-0 m-auto opacity-0 transition-opacity duration-200 group-hover/expand:opacity-100 group-focus-visible/expand:opacity-100 motion-reduce:transition-none';

const toggleButtonStyles: string = `text-text-muted flex size-10 shrink-0 items-center justify-center rounded-md transition-colors duration-200 hover:bg-white/4 hover:text-text-primary motion-reduce:transition-none ${focusStyles}`;

const listStyles: string = 'flex flex-col gap-1';

const itemStyles: string = 'relative';

const linkStyles: string = `text-text-muted text-body-md flex h-11 items-center gap-3 rounded-md px-2.5 transition-colors duration-200 hover:bg-white/4 hover:text-text-primary motion-reduce:transition-none ${focusStyles}`;

const linkActiveStyles: string = 'bg-bg-offset text-text-primary';

const indicatorStyles: string =
	'bg-accent pointer-events-none absolute inset-y-1 left-0 w-[3px] rounded-full';

const iconStyles: string = 'shrink-0';

const labelStyles: string =
	'whitespace-nowrap opacity-0 transition-opacity duration-200 group-data-[open=true]/sidebar:opacity-100 motion-reduce:transition-none';

const footerStyles: string = 'mt-auto flex flex-col gap-2';

const userStyles: string = 'flex h-11 items-center gap-3 px-1.5';

const userNameStyles: string = `text-text-muted text-body-sm ${labelStyles}`;

export {
	expandButtonStyles,
	expandIconStyles,
	expandMarkStyles,
	footerStyles,
	headerStyles,
	iconStyles,
	indicatorStyles,
	itemStyles,
	labelStyles,
	linkActiveStyles,
	linkStyles,
	listStyles,
	logoLinkStyles,
	panelStyles,
	spacerStyles,
	toggleButtonStyles,
	userNameStyles,
	userStyles,
};
