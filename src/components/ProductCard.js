import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProductCard({ image, name, price, rating, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View ${name}`}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
      </View>

      <Text style={styles.name} numberOfLines={2}>{name}</Text>

      <View style={styles.bottomRow}>
        <Text style={styles.price}>${price.toFixed(2)}</Text>
        <View style={styles.rating}>
          <Ionicons name="star" size={14} color="#171717" />
          <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 18
  },
  pressed: {
    opacity: 0.72
  },
  imageWrap: {
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#EDEDE8',
    marginBottom: 10
  },
  image: {
    width: '100%',
    height: '100%'
  },
  name: {
    color: '#171717',
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    marginBottom: 7
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#171717'
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3
  },
  ratingText: {
    fontSize: 13,
    color: '#666'
  }
});