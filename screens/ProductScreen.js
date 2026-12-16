
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
  TextInput,
  ScrollView,
} from 'react-native';

const products = [
  { id: '1', code: 'BRG001', name: 'Laptop Lenovo', category: 'Elektronik', stock: 15 },
  { id: '2', code: 'BRG002', name: 'Keyboard Mechanical', category: 'Aksesoris', stock: 30 },
  { id: '3', code: 'BRG003', name: 'Mouse Wireless', category: 'Aksesoris', stock: 45 },
  { id: '4', code: 'BRG004', name: 'Monitor 24 Inch', category: 'Elektronik', stock: 12 },
  { id: '5', code: 'BRG005', name: 'Printer Epson', category: 'Elektronik', stock: 10 },
  { id: '6', code: 'BRG006', name: 'Flashdisk Sandisk', category: 'Aksesoris', stock: 25 },
  { id: '7', code: 'BRG007', name: 'Keyboard Logitech', category: 'Aksesoris', stock: 20 },
  { id: '8', code: 'BRG008', name: 'Proyektor Epson', category: 'Elektronik', stock: 8 },
  { id: '9', code: 'BRG009', name: 'Scanner Canon', category: 'Elektronik', stock: 12 },
  { id: '10', code: 'BRG010', name: 'Speaker Bluetooth', category: 'Aksesoris', stock: 18 },
  { id: '11', code: 'BRG011', name: 'Mesin Fotokopi', category: 'Elektronik', stock: 7 },
  { id: '12', code: 'BRG012', name: 'Meja Kantor', category: 'Furniture', stock: 10 },
  { id: '13', code: 'BRG013', name: 'Kursi Kantor', category: 'Furniture', stock: 15 },
  { id: '14', code: 'BRG014', name: 'Kertas A4', category: 'ATK', stock: 100 },
  { id: '15', code: 'BRG015', name: 'Pulpen', category: 'ATK', stock: 150 },
  { id: '16', code: 'BRG016', name: 'Tinta Printer', category: 'ATK', stock: 0 },
];

const categories = [
  'Semua',
  'Elektronik',
  'Aksesoris',
  'ATK',
  'Furniture',
];

const stockFilters = [
  'Semua Stok',
  'Stok Tersedia',
  'Stok Menipis',
  'Stok Habis',
];

export default function ProductScreen() {

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedStock, setSelectedStock] = useState('Semua Stok');

  const filteredProducts = products.filter((item) => {

    const keyword = search.toLowerCase();

    const matchSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.code.toLowerCase().includes(keyword);

    const matchCategory =
      selectedCategory === 'Semua' ||
      item.category === selectedCategory;

    let matchStock = true;

    if (selectedStock === 'Stok Tersedia') {
      matchStock = item.stock > 10;
    } else if (selectedStock === 'Stok Menipis') {
      matchStock = item.stock >= 1 && item.stock <= 10;
    } else if (selectedStock === 'Stok Habis') {
      matchStock = item.stock === 0;
    }

    return matchSearch && matchCategory && matchStock;
  });

  const handleDetail = (item) => {
    Alert.alert(
      'Detail Barang',
      `Kode Barang : ${item.code}\n\n` +
      `Nama Barang : ${item.name}\n\n` +
      `Kategori : ${item.category}\n\n` +
      `Stok : ${item.stock}`
    );
  };

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => handleDetail(item)}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📦</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.code}>{item.code}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.categoryText}>{item.category}</Text>
      </View>

      <View style={styles.stockBox}>
        <Text style={styles.stockNumber}>{item.stock}</Text>
        <Text style={styles.stockText}>stok</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Data Barang
      </Text>

      <Text style={styles.subtitle}>
        Daftar barang yang tersedia di gudang
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Cari nama atau kode barang..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.filterTitle}>
        Filter Kategori
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {categories.map((category) => (
          <Pressable
            key={category}
            style={[
              styles.filterButton,
              selectedCategory === category &&
                styles.activeFilter,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === category &&
                  styles.activeFilterText,
              ]}
            >
              {category}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <Text style={styles.filterTitle}>
        Filter Kondisi Stok
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {stockFilters.map((filter) => (
          <Pressable
            key={filter}
            style={[
              styles.filterButton,
              selectedStock === filter &&
                styles.activeFilter,
            ]}
            onPress={() => setSelectedStock(filter)}
          >
            <Text
              style={[
                styles.filterText,
                selectedStock === filter &&
                  styles.activeFilterText,
              ]}
            >
              {filter}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>
          {filteredProducts.length} barang ditemukan
        </Text>

        {search.length > 0 && (
          <Text style={styles.searchResult}>
            Pencarian: "{search}"
          </Text>
        )}
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 15,
          paddingBottom: 30,
          flexGrow: 1,
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📦</Text>

            <Text style={styles.emptyTitle}>
              Barang tidak ditemukan
            </Text>

            <Text style={styles.emptyText}>
              Coba gunakan kata kunci atau filter yang berbeda.
            </Text>
          </View>
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F1FA',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#292333',
  },

  subtitle: {
    fontSize: 13,
    color: '#81788B',
    marginTop: 5,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginTop: 20,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E5DCEC',
  },

  filterTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#342B40',
    marginTop: 18,
    marginBottom: 10,
  },

  filterContainer: {
    height: 55,
    flexGrow: 0,
    marginBottom: 8,
  },

  filterContent: {
    alignItems: 'center',
    paddingRight: 5,
  },

  filterButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5DCEC',
  },

  activeFilter: {
    backgroundColor: '#68527C',
    borderColor: '#68527C',
  },

  filterText: {
    fontSize: 12,
    lineHeight: 18,
    color: '#68527C',
    fontWeight: '600',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  resultContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  resultText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#342B40',
  },

  searchResult: {
    fontSize: 11,
    color: '#68527C',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 65,
    height: 65,
    borderRadius: 16,
    backgroundColor: '#F1EAF7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 32,
  },

  info: {
    flex: 1,
    marginLeft: 13,
  },

  code: {
    fontSize: 10,
    fontWeight: '700',
    color: '#68527C',
  },

  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#342B40',
    marginTop: 2,
  },

  categoryText: {
    fontSize: 11,
    color: '#81788B',
    marginTop: 3,
  },

  stockBox: {
    alignItems: 'center',
    marginLeft: 10,
  },

  stockNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#68527C',
  },

  stockText: {
    fontSize: 10,
    color: '#81788B',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },

  emptyIcon: {
    fontSize: 50,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#342B40',
  },

  emptyText: {
    fontSize: 13,
    color: '#81788B',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 7,
  },

}
);