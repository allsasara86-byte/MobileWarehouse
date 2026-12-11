
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

export default function TransactionScreen() {

  const handleSettings = () => {
    Alert.alert(
      'Pengaturan',
      'Menu pengaturan transaksi gudang'
    );
  };

  const handleTransaction = (nama) => {
    Alert.alert(
      nama,
      'Fitur transaksi akan dikembangkan lebih lanjut pada Modul 5.'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HEADER */}
      <View style={styles.header}>

        <View>
          <Text style={styles.title}>
            Transaksi
          </Text>

          <Text style={styles.subtitle}>
            Aktivitas barang masuk dan barang keluar
          </Text>
        </View>

        <Pressable
          style={styles.settingsButton}
          onPress={handleSettings}
        >
          <Text style={styles.settingsIcon}>
            ⚙️
          </Text>
        </Pressable>

      </View>

      {/* BARANG MASUK */}
      <Pressable
        style={styles.card}
        onPress={() => handleTransaction('Barang Masuk')}
      >

        <View style={styles.iconContainer}>
          <Text style={styles.icon}>
            📥
          </Text>
        </View>

        <View style={styles.cardContent}>

          <Text style={styles.cardTitle}>
            Barang Masuk
          </Text>

          <Text style={styles.cardDescription}>
            Penerimaan barang dari supplier
          </Text>

          <Text style={styles.transactionCount}>
            35 transaksi
          </Text>

        </View>

      </Pressable>

      {/* BARANG KELUAR */}
      <Pressable
        style={styles.card}
        onPress={() => handleTransaction('Barang Keluar')}
      >

        <View style={styles.iconContainer}>
          <Text style={styles.icon}>
            📤
          </Text>
        </View>

        <View style={styles.cardContent}>

          <Text style={styles.cardTitle}>
            Barang Keluar
          </Text>

          <Text style={styles.cardDescription}>
            Pengeluaran barang dari gudang
          </Text>

          <Text style={styles.transactionCount}>
            18 transaksi
          </Text>

        </View>

      </Pressable>

      {/* INFORMASI */}
      <View style={styles.infoCard}>

        <Text style={styles.infoTitle}>
          ℹ️ Informasi
        </Text>

        <Text style={styles.infoText}>
          Fitur transaksi akan dikembangkan lebih
          lanjut pada Modul 5.
        </Text>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F1FA',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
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

  settingsButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E4D9F0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  settingsIcon: {
    fontSize: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 15,
    backgroundColor: '#F1EAF7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 18,
  },

  icon: {
    fontSize: 30,
  },

  cardContent: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#342B40',
  },

  cardDescription: {
    fontSize: 13,
    color: '#81788B',
    marginTop: 7,
  },

  transactionCount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#68527C',
    marginTop: 12,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 10,
    marginBottom: 30,
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#68527C',
    marginBottom: 12,
  },

  infoText: {
    fontSize: 13,
    color: '#81788B',
    lineHeight: 21,
  },

});
