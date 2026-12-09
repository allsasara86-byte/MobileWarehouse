
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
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
    category: 'Perabotan',
    stock: 10,
  },
];

export default function ProductScreen() {

  const handleDetail = (item) => {
    Alert.alert(
      'Detail Barang',
      `Kode: ${item.code}\n\n` +
      `Nama: ${item.name}\n\n` +
      `Kategori: ${item.category}\n\n` +
      `Stok: ${item.stock}`
    );
  };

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

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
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

  list: {
    paddingTop: 18,
    paddingBottom: 100,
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

});
