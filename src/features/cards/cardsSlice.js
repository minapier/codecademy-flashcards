import { createSlice } from "@reduxjs/toolkit";

export const cardsSlice = createSlice({
  name: "cards",
  initialState: {
    cards: {},
  },
  reducers: {
    addCard: (state, action) => {
      const { id, front, back } = action.payload;
      state.cards[id] = {
        id: id,
        front: front,
        back: back,
      };
    },
  },
  extraReducers: {},
});

export const selectCard = (cardId) => (state) => state.cards.cards[cardId];

export const { addCard } = cardsSlice.actions;
export const cardsReducer = cardsSlice.reducer;
