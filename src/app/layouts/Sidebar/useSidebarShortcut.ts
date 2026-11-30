import { useEffect } from 'react';
import { config } from '@/shared/lib/config/config.ts';
import { useSidebarStore } from './Sidebar.store.ts';

/**
 * Toggles the sidebar on Ctrl+B / ⌘+B while the calling component is mounted.
 */
export function useSidebarShortcut(): void {
	const toggle = useSidebarStore((state) => state.toggle);

	useEffect(() => {
		function handleKeyDown(event: KeyboardEvent) {
			if (!isSidebarShortcut(event)) return;

			event.preventDefault();
			toggle();
		}

		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [toggle]);
}

function isSidebarShortcut(event: KeyboardEvent): boolean {
	const { ctrlKey, metaKey, altKey, shiftKey, repeat, code } = event;
	return (
		(ctrlKey || metaKey) &&
		!altKey &&
		!shiftKey &&
		!repeat &&
		code === config.sidebarShortcut.code
	);
}
