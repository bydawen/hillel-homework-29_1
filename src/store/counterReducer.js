import { UP_COUNTER, DOWN_COUNTER, TRIGGER_ANIMATION } from './actions.js';

const initialState = {
  counter: 0,
  animation: false
}

export default function counterReducer(state = initialState , action) {
  let newStore;
  switch (action.type) {
    case UP_COUNTER:
      newStore = { ...state, counter: state.counter + 1, animation: true }
      return newStore;
    case DOWN_COUNTER:
      newStore = { ...state, counter: state.counter - 1, animation: true }
      return newStore;
    case TRIGGER_ANIMATION:
      newStore = { ...state, animation: false }
      return newStore;
    default:
      return state;
  }
}
