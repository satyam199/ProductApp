import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import QuantityControl from '../components/QuantityControl';

const CartScreen = () => {
    const cart = useSelector(state => state.cart);

    return (
        <FlatList
            data={cart}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
                <View style={style.containerView} >
                    <Image
                        source={item.image}
                        style={style.image}
                    />

                    <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 16, fontWeight: '600' }}>
                            {item.name}
                        </Text>
                        <Text>₹{item.price}</Text>

                        <QuantityControl item={item} />
                    </View>
                </View>
            )}
        />
    );
};

export default CartScreen;

const style = StyleSheet.create({
    containerView: {
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
    },
    image: {
        width: 80,
        height: 80,
        marginRight: 10,
        borderRadius: 6,
        resizeMode: 'contain',
    },
})

