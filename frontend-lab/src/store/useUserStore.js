import { create } from "zustand";

export const useUserStore = create((set) => ({
  // Search state
  search: "",
  setSearch: (search) => set({ search }),

  // View mode state
  viewMode: "grid",
  setViewMode: (viewMode) => set({ viewMode }),
}));
