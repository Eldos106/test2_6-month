import { create } from "zustand";

export const usePokemonStore = create((set) => ({
  collection: [],
  catchPokemon: (pokemon) =>
    set((state) => ({
      collection: [...state.collection, pokemon],
    })),
}));
