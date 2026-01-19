export const ADD_TO_CART = 'ADD_TO_CART';
export const INCREASE_QTY = 'INCREASE_QTY';
export const DECREASE_QTY = 'DECREASE_QTY';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';

export const addToCart = product => ({
  type: ADD_TO_CART,
  payload: product,
});

export const increaseQty = productId => ({
  type: INCREASE_QTY,
  payload: productId,
});

export const decreaseQty = productId => ({
  type: DECREASE_QTY,
  payload: productId,
});

export const removeFromCart = productId => ({
  type: REMOVE_FROM_CART,
  payload: productId,
});
