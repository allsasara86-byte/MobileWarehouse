
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';

const products = [
  {
    id: '1',
    code: 'BRG001',
    name: 'Webcam',
    category: 'Elektronik',
    stock: 15,
  },
  {
    id: '2',
    code: 'BRG002',
    name: 'Printer Pixma',
    category: 'Elektronik',
    stock: 30,
  },
  {
    id: '3',
    code: 'BRG003',
    name: 'PC Gaming',
    category: 'Elektronik',
    stock: 45,
  },
  {
    id: '4',
    code: 'BRG004',
    name: 'Flashdisk',
    category: 'Aksesoris',
    stock: 12,
  },
  {
    id: '5',
    code: 'BRG005',
    name: 'Mouse Logitech',
    category: 'Elektronik',
    stock: 20,
  },
  {
    id: '6',
    code: 'BRG006',
    name: 'Stand Laptop',
    category: 'Aksesoris',
    stock: 25,
  },
  {
    id: '7',
    code: 'BRG007',
    name: 'Proyektor',
    category: 'Elektronik',
    stock: 18,
  },
  {
    id: '8',
    code: 'BRG008',
    name: 'Lemari Arsip',
    category: 'Furniture',
    stock: 10,
  },

  // Data barang tambahan Modul 3
  {
    id: '9',
    code: 'BRG009',
    name: 'Scanner Canon',
    category: 'Elektronik',
    stock: 8,
  },
  {
    id: '10',
    code: 'BRG010',
    name: 'Kertas A4',
    category: 'ATK',
    stock: 100,
  },
  {
    id: '11',
    code: 'BRG011',
    name: 'Pulpen',
    category: 'ATK',
    stock: 150,
  },
  {
    id: '12',
    code: 'BRG012',
    name: 'Map Folder',
    category: 'ATK',
    stock: 60,
  },
  {
    id: '13',
    code: 'BRG013',
    name: 'Meja Kantor',
    category: 'Furniture',
    stock: 6,
  },
  {
    id: '14',
    code: 'BRG014',
    name: 'Kursi Kantor',
    category: 'Furniture',
    stock: 12,
  },
  {
    id: '15',
    code: 'BRG015',
    name: 'Stapler',
    category: 'ATK',
    stock: 20,
  },
];

const categories = [
  'Semua',
  'Elektronik',
  'Aksesoris',
  'ATK',
  'Furniture',
];

export default function ProductScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');

  const handleDetail = (item) => {
    Alert.alert(
      'Detail Barang',
      `Kode: ${item.code}\n\n` +
      `Nama: ${item.name}\n\n` +
      `Kategori: ${item.category}\n\n` +
      `Stok: ${item.stock}`
    );
  };

  // Fungsi pencarian dan filter barang
  const filteredProducts = products.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.code.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'Semua' || item.category === category;

    return matchesSearch && matchesCategory;
  });

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => handleDetail(item)}
    >
      <View style={styles.iconContainer}>
        <View style={styles.iconBox}>
          <View style={styles.iconTop} />
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.code}>
          {item.code}
        </Text>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.category}>
          {item.category}
        </Text>
      </View>

      <View style={styles.stockBox}>
        <Text style={styles.stockNumber}>
          {item.stock}
        </Text>

        <Text style={styles.stockText}>
          stok
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerInfo}>
          <Text style={styles.title}>
            Data Barang
          </Text>

          <Text style={styles.subtitle}>
            Daftar barang yang tersedia di gudang
          </Text>
        </View>

        <Pressable
          style={styles.settingsButton}
          onPress={() =>
            Alert.alert(
              'Pengaturan',
              'Menu pengaturan gudang'
            )
          }
        >
          <Text style={styles.settingsIcon}>
            ⚙
          </Text>
        </Pressable>
      </View>

      {/* Kolom pencarian */}
      <TextInput
        style={styles.searchInput}
        placeholder="Cari kode atau nama barang..."
        placeholderTextColor="#A69AAF"
        value={search}
        onChangeText={setSearch}
      />

      {/* Filter kategori */}
      <Text style={styles.filterTitle}>
        Filter Kategori
      </Text>

      <View style={styles.categoryContainer}>
        {categories.map((item) => (
          <Pressable
            key={item}
            style={[
              styles.categoryButton,
              category === item && styles.activeCategory,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryButtonText,
                category === item && styles.activeCategoryText,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Jumlah hasil */}
      <Text style={styles.resultText}>
        Menampilkan {filteredProducts.length} barang
      </Text>

      {/* Daftar barang */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              Barang tidak ditemukan
            </Text>

            <Text style={styles.emptyText}>
              Coba gunakan kata pencarian atau kategori lain.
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
    backgroundColor: '#F7F3FA',
    paddingHorizontal: 15,
    paddingTop: 35,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerInfo: {
    flex: 1,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#30263D',
  },

  subtitle: {
    fontSize: 11,
    color: '#81778B',
    marginTop: 5,
  },

  settingsButton: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#E8DFEF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    borderWidth: 2,
    borderColor: '#F0EAF5',
  },

  settingsIcon: {
    fontSize: 22,
    color: '#625078',
  },

  // Style pencarian
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 15,
    height: 48,
    fontSize: 13,
    color: '#30263D',
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E8DFEF',
  },

  // Style filter
  filterTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#30263D',
    marginTop: 17,
    marginBottom: 9,
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },

  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8DFEF',
  },

  activeCategory: {
    backgroundColor: '#625078',
    borderColor: '#625078',
  },

  categoryButtonText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#625078',
  },

  activeCategoryText: {
    color: '#FFFFFF',
  },

  resultText: {
    fontSize: 11,
    color: '#81778B',
    marginTop: 14,
    marginBottom: 2,
  },

  list: {
    paddingTop: 12,
    paddingBottom: 100,
    flexGrow: 1,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    minHeight: 85,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 15,
    backgroundColor: '#F0EAF5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconBox: {
    width: 28,
    height: 24,
    backgroundColor: '#C58B52',
    borderRadius: 4,
    justifyContent: 'center',
  },

  iconTop: {
    height: 6,
    backgroundColor: '#E0B17C',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },

  info: {
    flex: 1,
    marginLeft: 11,
  },

  code: {
    fontSize: 10,
    fontWeight: '700',
    color: '#625078',
  },

  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#30263D',
    marginTop: 3,
  },

  category: {
    fontSize: 11,
    color: '#81778B',
    marginTop: 3,
  },

  stockBox: {
    alignItems: 'center',
    marginLeft: 5,
    minWidth: 35,
  },

  stockNumber: {
    fontSize: 21,
    fontWeight: '800',
    color: '#625078',
  },

  stockText: {
    fontSize: 10,
    color: '#81778B',
  },

  // Tampilan jika barang tidak ditemukan
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 45,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#625078',
  },

  emptyText: {
    fontSize: 12,
    color: '#81778B',
    textAlign: 'center',
    marginTop: 8,
  },

});
