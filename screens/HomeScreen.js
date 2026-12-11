
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';

export default function HomeScreen() {
  const menu = [
    {
      icon: '📦',
      title: 'Data Barang',
      desc: 'Kelola data barang gudang',
    },
    {
      icon: '🔄',
      title: 'Transaksi',
      desc: 'Kelola barang masuk dan keluar',
    },
    {
      icon: '📋',
      title: 'Riwayat',
      desc: 'Lihat riwayat aktivitas gudang',
    },
  ];

  const pengaturan = () => {
    Alert.alert('Pengaturan', 'Menu pengaturan aplikasi gudang');
  };

  const bukaMenu = (nama) => {
    Alert.alert(nama, 'Menu ' + nama + ' dipilih');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#F5F1FA"
        barStyle="dark-content"
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.namaGudang}>
              SyaJaya GUDANG
            </Text>
            <Text style={styles.judul}>
              Dashboard
            </Text>
          </View>

          <Pressable
            style={styles.btnSetting}
            onPress={pengaturan}
          >
            <Text style={styles.iconSetting}>⚙️</Text>
          </Pressable>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.salam}>
            Halo, Allsa Sara! 👋
          </Text>
          <Text style={styles.descWelcome}>
            Selamat datang di Mobile Warehouse Management System.
          </Text>
          <Text style={styles.nim}>
            PT.202413007
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Ringkasan Gudang
        </Text>

        <View style={styles.statistik}>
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

        <Text style={styles.sectionTitle}>
          Menu Utama
        </Text>

        {menu.map((item, index) => (
          <Pressable
            key={index}
            style={styles.menuCard}
            onPress={() => bukaMenu(item.title)}
          >
            <View style={styles.menuIcon}>
              <Text style={styles.iconText}>
                {item.icon}
              </Text>
            </View>

            <View style={styles.menuInfo}>
              <Text style={styles.menuTitle}>
                {item.title}
              </Text>
              <Text style={styles.menuDesc}>
                {item.desc}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F1FA',
  },

  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 18,
    paddingTop: 42,
    paddingBottom: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },

  namaGudang: {
    fontSize: 10,
    color: '#77648B',
    fontWeight: '600',
    letterSpacing: 1,
  },

  judul: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#292333',
    marginTop: 4,
  },

  btnSetting: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#E4D9F0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconSetting: {
    fontSize: 22,
  },

  welcome: {
    backgroundColor: '#68527C',
    borderRadius: 22,
    padding: 20,
    marginBottom: 28,
  },

  salam: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },

  descWelcome: {
    fontSize: 12,
    color: '#F1EAF7',
    lineHeight: 19,
  },

  nim: {
    fontSize: 11,
    color: '#E6DCEE',
    marginTop: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#292333',
    marginBottom: 16,
  },

  statistik: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },

  statCard: {
    backgroundColor: '#FFFFFF',
    width: '31.5%',
    borderRadius: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },

  statIcon: {
    fontSize: 22,
    marginBottom: 10,
  },

  statNumber: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#292333',
  },

  statLabel: {
    fontSize: 10,
    color: '#81788B',
    marginTop: 8,
    textAlign: 'center',
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  menuIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#F1EAF7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  iconText: {
    fontSize: 22,
  },

  menuInfo: {
    flex: 1,
  },

  menuTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#342B40',
  },

  menuDesc: {
    fontSize: 11,
    color: '#81788B',
    marginTop: 5,
  },
});
