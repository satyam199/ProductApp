export const TOGGLE_WISHLIST = 'TOGGLE_WISHLIST';

export const toggleWishlist = product => ({
  type: TOGGLE_WISHLIST,
  payload: product,
});
