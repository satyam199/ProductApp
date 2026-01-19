import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { toggleWishlist } from '../redux/wishlistSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlist = useSelector(state => state.wishlist);
  const isWishlisted = wishlist.some(i => i.id === product.id);

  return (
    <View style={style.container}>
      <Image source={ product.image } style={style.image} />
      <Text>{product.name}</Text>
      <Text>₹{product.price}</Text>

      <Button title="Add to Cart" onPress={() => dispatch(addToCart(product))} />
      <Button
        title={isWishlisted ? 'Remove Wishlist' : 'Add Wishlist'}
        onPress={() => dispatch(toggleWishlist(product))}
      />
    </View>
  );
}

const style = StyleSheet.create({
  container:{
    margin: 10, 
    width: 200
  },
  image:{
    width: 120, 
    height: 120, 
    resizeMode: 'contain',
  }

})
