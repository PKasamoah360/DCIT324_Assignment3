import React from 'react';
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useCart } from '../context/CartContext';

function CartItem({ item, onRemove, onChangeQuantity }) {
  return (
    <View style={styles.item}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <View style={styles.itemTop}>
          <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
          <Pressable onPress={() => onRemove(item.id)}>
            <Ionicons name="trash-outline" size={19} color="#777" />
          </Pressable>
        </View>

        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>

        <View style={styles.quantityRow}>
          <Pressable
            style={styles.smallButton}
            onPress={() => onChangeQuantity(item.id, item.quantity - 1)}
          >
            <Ionicons name="remove" size={16} color="#171717" />
          </Pressable>
          <Text style={styles.quantity}>{item.quantity}</Text>
          <Pressable
            style={styles.smallButton}
            onPress={() => onChangeQuantity(item.id, item.quantity + 1)}
          >
            <Ionicons name="add" size={16} color="#171717" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default function CartScreen() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, total } = useCart();

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="cart-outline" size={34} color="#171717" />
          </View>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>
            Add products from the Home tab to see them here.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.eyebrow}>YOUR BAG</Text>
              <Text style={styles.title}>Cart</Text>
            </View>
            <Pressable onPress={clearCart}>
              <Text style={styles.clear}>Clear all</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onRemove={removeFromCart}
            onChangeQuantity={updateQuantity}
          />
        )}
        ListFooterComponent={
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${total.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>Free</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
            <Pressable style={styles.checkout}>
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </Pressable>
          </View>
        }
      />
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 1.8,
    color: '#858580',
    fontWeight: '700'
  },
  title: {
    marginTop: 2,
    fontSize: 34,
    color: '#171717',
    fontWeight: '800'
  },
  clear: {
    color: '#777',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 5
  },
  item: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 11,
    marginBottom: 12
  },
  itemImage: {
    width: 92,
    height: 105,
    borderRadius: 12,
    backgroundColor: '#EDEDE8'
  },
  itemInfo: {
    flex: 1,
    paddingLeft: 12
  },
  itemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8
  },
  itemName: {
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
    color: '#171717'
  },
  itemPrice: {
    marginTop: 5,
    fontWeight: '800',
    color: '#171717'
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
    gap: 9
  },
  smallButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F1F1ED',
    justifyContent: 'center',
    alignItems: 'center'
  },
  quantity: {
    minWidth: 18,
    textAlign: 'center',
    fontWeight: '800',
    color: '#171717'
  },
  summary: {
    marginTop: 12,
    padding: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 18
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  summaryLabel: {
    color: '#777',
    fontSize: 14
  },
  summaryValue: {
    color: '#171717',
    fontSize: 14,
    fontWeight: '700'
  },
  totalRow: {
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#E7E7E3',
    marginTop: 3
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#171717'
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#171717'
  },
  checkout: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#171717',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8
  },
  checkoutText: {
    color: '#FFFFFF',
    fontWeight: '800'
  },
  empty: {
    flex: 1,
    paddingHorizontal: 40,
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyTitle: {
    marginTop: 18,
    fontSize: 22,
    fontWeight: '800',
    color: '#171717'
  },
  emptyText: {
    marginTop: 8,
    textAlign: 'center',
    color: '#777',
    lineHeight: 20
  }
});