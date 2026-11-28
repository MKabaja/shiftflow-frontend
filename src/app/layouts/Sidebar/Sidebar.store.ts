import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { config } from '@/shared/lib/config/config.ts';

type SidebarStore = {
	isOpen: boolean;
	toggle: () => void;
};

export const useSidebarStore = create<SidebarStore>()(
	persist(
		(set) => ({
			isOpen: false,
			toggle: () => set((state) => ({ isOpen: !state.isOpen })),
		}),
		{
			name: config.storageKeys.sidebar,
		},
	),
);
