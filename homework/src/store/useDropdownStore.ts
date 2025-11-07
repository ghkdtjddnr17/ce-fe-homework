'use client';
import { create } from 'zustand';

interface DropdownState {
    isOpen: boolean;
    position?: { top: number; left: number; right: number } | null;
    content: React.ReactNode | null;
    openDropdown: (content: React.ReactNode, pos?: { top: number; left: number; right: number }) => void;
    closeDropdown: () => void;
    dropdownReset: () => void;
}

export const useDropdownStore = create<DropdownState>((set) => ({
    isOpen: false,
    position: null,
    content: null,
    openDropdown: (content, position) => set({ isOpen: true, content, position: position ?? null }),
    closeDropdown: () => set({ isOpen: false, content: null, position: null }),
    dropdownReset: () => set({ isOpen: false, content: null }),
}));
