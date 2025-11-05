// src/store/viewModeStore.ts
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type ViewMode = "list" | "card";

interface ViewModeState {
    viewMode: ViewMode;
    setViewMode: (newMode: ViewMode) => void;
    isHydrated: boolean;
}

export const useViewModeStore = create<ViewModeState>()(
    persist(
        (set) => ({
            viewMode: "list",
            setViewMode: (newMode) => set({ viewMode: newMode }),
            isHydrated: false,
        }),
        {
            name: "view-mode",
            storage:
                typeof window !== "undefined"
                    ? createJSONStorage(() => localStorage)
                    : undefined,
            onRehydrateStorage: () => () => {
                useViewModeStore.setState({ isHydrated: true });
            },
        }
    )
);
