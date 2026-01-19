import React from 'react';
import { FlatList } from 'react-native';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

export default function ProductListScreen() {
  return (
    <FlatList
      data={PRODUCTS}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={item => item.id}
      renderItem={({ item }) => <ProductCard product={item} />}
    />
  );
}
