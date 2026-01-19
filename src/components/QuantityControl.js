import React from 'react';
import { View, Button, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import {
  increaseQty,
  decreaseQty,
} from '../redux/actions/cartActions';

const QuantityControl = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <View style={style.container}>
      <Button title="-" onPress={() => dispatch(decreaseQty(item.id))} />
      <Text style={{ marginHorizontal: 10 }}>{item.quantity}</Text>
      <Button title="+" onPress={() => dispatch(increaseQty(item.id))} />
    </View>
  );
};

export default QuantityControl;

const style = StyleSheet.create({
  container:{
    flexDirection: 'row', 
    alignItems: 'center'
  }
})
