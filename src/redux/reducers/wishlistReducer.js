import { TOGGLE_WISHLIST } from '../actions/wishlistActions';

const initialState = [];

const wishlistReducer = (state = initialState, action) => {
  switch (action.type) {
    case TOGGLE_WISHLIST: {
      const exists = state.find(item => item.id === action.payload.id);

      if (exists) {
        return state.filter(item => item.id !== action.payload.id);
      }

      return [...state, action.payload];
    }

    default:
      return state;
  }
};

export default wishlistReducer;
