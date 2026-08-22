import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useCart } from '../context/CartContext';

export default function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const total = product.price * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    Alert.alert('Added to cart', `${quantity} × ${product.name} added successfully.`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
        </View>

        <View style={styles.categoryRow}>
          <Text style={styles.category}>{product.category}</Text>
          <View style={styles.rating}>
            <Ionicons name="star" size={15} color="#171717" />
            <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
          </View>
        </View>

        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>

        <Text style={styles.description}>
          A carefully selected everyday item with a clean, versatile design.
          Add it to your cart and adjust the quantity before checkout.
        </Text>

        <Text style={styles.label}>Quantity</Text>

        <View style={styles.quantityRow}>
          <Pressable
            style={styles.quantityButton}
            onPress={() => setQuantity((value) => Math.max(1, value - 1))}
          >
            <Ionicons name="remove" size={20} color="#171717" />
          </Pressable>

          <Text style={styles.quantity}>{quantity}</Text>

          <Pressable
            style={styles.quantityButton}
            onPress={() => setQuantity((value) => value + 1)}
          >
            <Ionicons name="add" size={20} color="#171717" />
          </Pressable>
        </View>

        <View style={styles.actionRow}>
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.total}>${total.toFixed(2)}</Text>
          </View>

          <Pressable style={styles.addButton} onPress={handleAddToCart}>
            <Ionicons name="cart-outline" size={19} color="#FFFFFF" />
            <Text style={styles.addText}>Add to Cart</Text>
          </Pressable>
        </View>

        <Pressable
          style={styles.viewCartButton}
          onPress={() => navigation.navigate('HomeTab', { screen: 'Home' })}
        >
          <Text style={styles.viewCartText}>Continue shopping</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F7F5'
  },
  content: {
    padding: 18,
    paddingBottom: 35
  },
  imageWrap: {
    height: 330,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#EDEDE8'
  },
  image: {
    width: '100%',
    height: '100%'
  },
  categoryRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  category: {
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: '#777773',
    fontWeight: '700'
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  ratingText: {
    fontWeight: '700',
    color: '#444'
  },
  name: {
    marginTop: 8,
    fontSize: 29,
    lineHeight: 35,
    color: '#171717',
    fontWeight: '800'
  },
  price: {
    marginTop: 8,
    fontSize: 21,
    color: '#171717',
    fontWeight: '800'
  },
  description: {
    marginTop: 15,
    fontSize: 14,
    lineHeight: 22,
    color: '#6D6D68'
  },
  label: {
    marginTop: 24,
    marginBottom: 10,
    fontSize: 14,
    color: '#171717',
    fontWeight: '800'
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14
  },
  quantityButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center'
  },
  quantity: {
    minWidth: 25,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '800',
    color: '#171717'
  },
  actionRow: {
    marginTop: 26,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: '#E4E4DF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  totalLabel: {
    color: '#777773',
    fontSize: 12
  },
  total: {
    marginTop: 2,
    fontSize: 22,
    fontWeight: '800',
    color: '#171717'
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#171717',
    paddingHorizontal: 19,
    height: 48,
    borderRadius: 24
  },
  addText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800'
  },
  viewCartButton: {
    marginTop: 15,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: '#D8D8D2',
    justifyContent: 'center',
    alignItems: 'center'
  },
  viewCartText: {
    color: '#171717',
    fontWeight: '700'
  }
});