import { create } from "zustand";

interface BookmarksState {
  ids: number[];
  toggle: (id: number) => void;
}

export const useBookmarksStore = create<BookmarksState>((set) => ({
  ids: [],
  toggle: (id) =>
    set((state) => ({
      ids: state.ids.includes(id)
        ? state.ids.filter((existing) => existing !== id)
        : [...state.ids, id],
    })),
}));
