import React from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleWishlist } from '../redux/actions/wishlistActions';
import { addToCart } from '../redux/actions/cartActions';

const WishlistScreen = () => {
  const wishlist = useSelector(state => state.wishlist);
  const dispatch = useDispatch();

  if (wishlist.length === 0) {
    return <Text>Your wishlist is empty</Text>;
  }

  return (
    <FlatList
      data={wishlist}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <View style={{ padding: 10 }}>
          <Text>{item.name}</Text>
          <Text>₹{item.price}</Text>

          <Button
            title="Add to Cart"
            onPress={() => dispatch(addToCart(item))}
          />

          <Button
            title="Remove from Wishlist"
            onPress={() => dispatch(toggleWishlist(item))}
          />
        </View>
      )}
    />
  );
};

export default WishlistScreen;
