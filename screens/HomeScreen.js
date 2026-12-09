
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Pressable,
  Alert,
} from 'react-native';

export default function HomeScreen() {
  const menuKlik = (nama) => {
    Alert.alert(
      'Mobile Warehouse',
      'Kamu memilih menu ' + nama
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#F7F3FA"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.appName}>
              SyaJaya GUDANG
            </Text>

            <Text style={styles.dashboard}>
              Dashboard
            </Text>
          </View>

          <Pressable
            style={styles.settingButton}
            onPress={() =>
              Alert.alert(
                'Pengaturan',
                'Menu pengaturan aplikasi Mobile Warehouse'
              )
            }
          >
            <Text style={styles.settingIcon}>
              ⚙️
            </Text>
          </Pressable>
        </View>

        {/* KARTU SAMBUTAN */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>
            Halo, Allsa Sara! 👋
          </Text>

          <Text style={styles.welcomeText}>
            Selamat datang di Mobile Warehouse Management System.
          </Text>

          <Text style={styles.welcomeCode}>
            PT.202413007
          </Text>
        </View>

        {/* RINGKASAN GUDANG */}
        <Text style={styles.sectionTitle}>
          Ringkasan Gudang
        </Text>

        <View style={styles.statsContainer}>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📦</Text>
            <Text style={styles.statNumber}>120</Text>
            <Text style={styles.statLabel}>Barang</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📥</Text>
            <Text style={styles.statNumber}>35</Text>
            <Text style={styles.statLabel}>Barang Masuk</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📤</Text>
            <Text style={styles.statNumber}>18</Text>
            <Text style={styles.statLabel}>Barang Keluar</Text>
          </View>

        </View>

        {/* MENU UTAMA */}
        <Text style={styles.sectionTitle}>
          Menu Utama
        </Text>

        <Pressable
          style={styles.menuCard}
          onPress={() => menuKlik('Data Barang')}
        >
          <Text style={styles.menuIcon}>📦</Text>

          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>
              Data Barang
            </Text>

            <Text style={styles.menuDescription}>
              Kelola data barang gudang
            </Text>
          </View>
        </Pressable>

        <Pressable
          style={styles.menuCard}
          onPress={() => menuKlik('Transaksi')}
        >
          <Text style={styles.menuIcon}>🔄</Text>

          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>
              Transaksi
            </Text>

            <Text style={styles.menuDescription}>
              Kelola barang masuk dan keluar
            </Text>
          </View>
        </Pressable>

        <Pressable
          style={styles.menuCard}
          onPress={() => menuKlik('Riwayat')}
        >
          <Text style={styles.menuIcon}>📋</Text>

          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>
              Riwayat
            </Text>

            <Text style={styles.menuDescription}>
              Lihat riwayat transaksi
            </Text>
          </View>
        </Pressable>

        {/* INFORMASI */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Informasi
          </Text>

          <Text style={styles.infoText}>
            Gunakan aplikasi ini untuk mengelola data barang
            dan aktivitas gudang secara lebih terstruktur.
          </Text>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Mobile Warehouse Management System
          </Text>

          <Text style={styles.footerSubText}>
            Modul 2 • React Native + Expo
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F3FA',
  },

  container: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },

  appName: {
    fontSize: 13,
    letterSpacing: 2,
    color: '#81708F',
    fontWeight: '700',
  },

  dashboard: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#30263D',
    marginTop: 8,
  },

  settingButton: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#E8DFEF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#F0EAF5',
  },

  settingIcon: {
    fontSize: 27,
  },

  welcomeCard: {
    backgroundColor: '#625078',
    padding: 25,
    borderRadius: 25,
    marginBottom: 42,
  },

  welcomeTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 14,
  },

  welcomeText: {
    fontSize: 15,
    color: '#F1EAF7',
    lineHeight: 23,
  },

  welcomeCode: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 14,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '600',
    color: '#30263D',
    marginBottom: 20,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 48,
  },

  statCard: {
    width: '31.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingVertical: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statIcon: {
    fontSize: 29,
    marginBottom: 12,
  },

  statNumber: {
    fontSize: 24,
    fontWeight: '600',
    color: '#30263D',
  },

  statLabel: {
    fontSize: 11,
    color: '#81778B',
    marginTop: 7,
    textAlign: 'center',
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    borderRadius: 23,
    marginBottom: 18,
  },

  menuIcon: {
    fontSize: 35,
    marginRight: 22,
  },

  menuContent: {
    flex: 1,
  },

  menuTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#30263D',
  },

  menuDescription: {
    fontSize: 14,
    color: '#81778B',
    marginTop: 6,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 23,
    marginTop: 35,
  },

  infoTitle: {
    fontSize: 19,
    fontWeight: '600',
    color: '#30263D',
    marginBottom: 15,
  },

  infoText: {
    fontSize: 15,
    color: '#81778B',
    lineHeight: 24,
  },

  footer: {
    alignItems: 'center',
    marginTop: 45,
  },

  footerText: {
    fontSize: 13,
    color: '#81778B',
    textAlign: 'center',
  },

  footerSubText: {
    fontSize: 12,
    color: '#A69AAF',
    marginTop: 10,
  },
});
