import React from 'react';
import { Provider } from 'react-redux';
import { configureStore, createSlice } from '@reduxjs/toolkit';
import GameScreen from './GameScreen';

// Redux slice
const gameSlice = createSlice({
  name: 'game',
  initialState: {
    secret: Math.floor(Math.random() * 100) + 1,
    guesses: [],
    status: 'playing', // playing | won
  },
  reducers: {
    makeGuess(state, action) {
      const guess = action.payload;
      state.guesses.push(guess);
      if (guess === state.secret) {
        state.status = 'won';
      }
    },
    resetGame(state) {
      state.secret = Math.floor(Math.random() * 100) + 1;
      state.guesses = [];
      state.status = 'playing';
    },
  },
});

export const { makeGuess, resetGame } = gameSlice.actions;

const store = configureStore({
  reducer: { game: gameSlice.reducer },
});

export default function App() {
  return (
    <Provider store={store}>
      <GameScreen />
    </Provider>
  );
}