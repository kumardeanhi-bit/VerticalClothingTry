import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
  TextInput,
} from 'react-native';

const CLOTHING_ITEMS = [
  {
    id: '1',
    name: 'Classic Denim Jacket',
    brand: 'Urban Edge',
    price: '$89.99',
    category: 'Jackets',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400',
    colors: ['#2c3e50', '#34495e', '#7f8c8d'],
  },
  {
    id: '2',
    name: 'Cotton Crew Neck Tee',
    brand: 'Bare Basics',
    price: '$24.99',
    category: 'Tops',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    colors: ['#ffffff', '#000000', '#e74c3c', '#3498db'],
  },
  {
    id: '3',
    name: 'Slim Fit Chinos',
    brand: 'Tailored Co.',
    price: '$54.99',
    category: 'Bottoms',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400',
    colors: ['#8B4513', '#2c3e50', '#556b2f'],
  },
  {
    id: '4',
    name: 'Wool Blend Blazer',
    brand: 'Refined',
    price: '$149.99',
    category: 'Jackets',
    image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400',
    colors: ['#1a1a2e', '#16213e', '#2c3e50'],
  },
  {
    id: '5',
    name: 'Linen Summer Dress',
    brand: 'Breeze',
    price: '$69.99',
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    colors: ['#f5f5dc', '#ffdab9', '#87CEEB', '#98fb98'],
  },
  {
    id: '6',
    name: 'Leather Crossbody Bag',
    brand: 'Nomad',
    price: '$79.99',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
    colors: ['#8B4513', '#000000', '#2c3e50'],
  },
  {
    id: '7',
    name: 'Cashmere Sweater',
    brand: 'Luxe Knits',
    price: '$119.99',
    category: 'Tops',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400',
    colors: ['#c0392b', '#2c3e50', '#7f8c8d', '#f39c12'],
  },
  {
    id: '8',
    name: 'High-Waist Jeans',
    brand: 'Denim Co.',
    price: '$64.99',
    category: 'Bottoms',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400',
    colors: ['#2980b9', '#2c3e50', '#7f8c8d'],
  },
  {
    id: '9',
    name: 'Running Sneakers',
    brand: 'Pulse',
    price: '$99.99',
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    colors: ['#ffffff', '#e74c3c', '#2c3e50', '#f1c40f'],
  },
  {
    id: '10',
    name: 'Silk Evening Gown',
    brand: 'Opulence',
    price: '$249.99',
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400',
    colors: ['#0a0a23', '#8B0000', '#000000', '#1a1a2e'],
  },
];

const CATEGORIES = ['All', 'Tops', 'Bottoms', 'Jackets', 'Dresses', 'Footwear', 'Accessories'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = CLOTHING_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => setSelectedItem(selectedItem?.id === item.id ? null : item)}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardOverlay}>
        <View style={styles.cardContent}>
          <Text style={styles.cardBrand}>{item.brand}</Text>
          <Text style={styles.cardName}>{item.name}</Text>
          <Text style={styles.cardPrice}>{item.price}</Text>
          <View style={styles.colorRow}>
            {item.colors.map((color, idx) => (
              <View key={idx} style={[styles.colorDot, { backgroundColor: color }]} />
            ))}
          </View>
        </View>
        <TouchableOpacity
          style={[styles.wishlistBtn, wishlist[item.id] && styles.wishlistBtnActive]}
          onPress={() => toggleWishlist(item.id)}
        >
          <Text style={styles.wishlistIcon}>
            {wishlist[item.id] ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>
      {selectedItem?.id === item.id && (
        <View style={styles.expandedInfo}>
          <View style={styles.expandedRow}>
            <Text style={styles.expandedLabel}>Category</Text>
            <Text style={styles.expandedValue}>{item.category}</Text>
          </View>
          <View style={styles.expandedRow}>
            <Text style={styles.expandedLabel}>Available Colors</Text>
            <View style={styles.colorRow}>
              {item.colors.map((color, idx) => (
                <View key={idx} style={[styles.colorDotLg, { backgroundColor: color }]} />
              ))}
            </View>
          </View>
          <TouchableOpacity style={styles.addToCartBtn}>
            <Text style={styles.addToCartText}>Add to Cart • {item.price}</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>V E R T I C A L</Text>
        <Text style={styles.headerSubtitle}>Clothing Try-On</Text>
        <Text style={styles.headerTagline}>Browse. Try. Love.</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or brand..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Category Filter */}
      <View style={styles.categoriesRow}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryChip,
              selectedCategory === cat && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === cat && styles.categoryChipTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Item Count */}
      <Text style={styles.itemCount}>{filteredItems.length} items</Text>

      {/* Product Grid */}
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />

      {/* Cart Bar */}
      {Object.keys(wishlist).filter((k) => wishlist[k]).length > 0 && (
        <View style={styles.cartBar}>
          <Text style={styles.cartBarText}>
            ♥ {Object.keys(wishlist).filter((k) => wishlist[k]).length} items saved
          </Text>
          <TouchableOpacity style={styles.cartBarBtn}>
            <Text style={styles.cartBarBtnText}>View All</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#e74c3c',
    fontWeight: '600',
    marginTop: 2,
  },
  headerTagline: {
    fontSize: 12,
    color: '#555',
    marginTop: 2,
    letterSpacing: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    height: '100%',
  },
  categoriesRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 8,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  categoryChipActive: {
    backgroundColor: '#e74c3c',
    borderColor: '#e74c3c',
  },
  categoryChipText: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  categoryChipTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  itemCount: {
    color: '#555',
    fontSize: 12,
    paddingHorizontal: 20,
    marginBottom: 6,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: '#111',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  cardImage: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  cardOverlay: {
    flexDirection: 'row',
    padding: 14,
    alignItems: 'flex-start',
  },
  cardContent: {
    flex: 1,
  },
  cardBrand: {
    fontSize: 11,
    color: '#e74c3c',
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  cardName: {
    fontSize: 17,
    color: '#fff',
    fontWeight: '700',
    marginTop: 2,
  },
  cardPrice: {
    fontSize: 15,
    color: '#2ecc71',
    fontWeight: '600',
    marginTop: 4,
  },
  colorRow: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 6,
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#333',
  },
  colorDotLg: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  wishlistBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  wishlistBtnActive: {
    backgroundColor: '#2c0a0a',
    borderColor: '#e74c3c',
  },
  wishlistIcon: {
    fontSize: 18,
    color: '#e74c3c',
  },
  expandedInfo: {
    padding: 14,
    paddingTop: 0,
    gap: 10,
  },
  expandedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expandedLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  expandedValue: {
    fontSize: 12,
    color: '#aaa',
    fontWeight: '600',
  },
  addToCartBtn: {
    backgroundColor: '#2ecc71',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  cartBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1a1a2e',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#2a2a3e',
  },
  cartBarText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  cartBarBtn: {
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  cartBarBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
});
