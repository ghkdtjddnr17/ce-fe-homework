import { create } from "zustand";
import { ReactNode } from "react";

type ModalItem = {
    id: string;
    content: ReactNode;
};

type ModalState = {
    stack: ModalItem[];
    openModal: (content: ReactNode) => void;
    closeModal: () => void;
    closeAll: () => void;
    reset: () => void;
};

export const useModalStore = create<ModalState>((set) => ({
    stack: [],
    openModal: (content) =>
        set((state) => ({
            stack: [...state.stack, { id: crypto.randomUUID(), content }],
        })),
    closeModal: () =>
        set((state) => ({
            stack: state.stack.slice(0, -1),
        })),
    closeAll: () => set({ stack: [] }),
    reset: () => set({ stack: [] })
}));
