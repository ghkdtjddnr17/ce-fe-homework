import { create } from 'zustand';

type BoardState = {
    keyword: string;
    page: number;
    perPage: number;
    setKeyword: (keyword: string) => void;
    setPage: (page: number) => void;
    reset: () => void;
};
export const useBoardStore = create<BoardState>((set) => ({
    keyword: "",
    page: 1,
    perPage: 10,
    setKeyword: (keyword) =>
        set(() => ({
            keyword,
            page: 1,
        })),
    setPage: (page) => set({ page }),
    reset: () => set({ keyword: "", page: 1 }),
}));
