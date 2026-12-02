
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from 'react-native';

export default function App() {

  const mulaiAplikasi = () => {
    Alert.alert(
      'Mobile Warehouse',
      'Selamat datang di Gudang SyaJaya!',
      [{ text: 'OK' }]
    );
  };

  const pengaturan = () => {
    Alert.alert('Pengaturan', 'Menu Pengaturan Aplikasi');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#f0f9f2"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >

        {/* Pengaturan */}
        <Pressable
          style={styles.settings}
          onPress={pengaturan}
        >
          <Text style={styles.settingsText}>⚙</Text>
        </Pressable>

        {/* Logo */}
        <Text style={styles.logo}>📦</Text>

        {/* Judul Aplikasi */}
        <Text style={styles.title}>
          Mobile Warehouse
        </Text>

        <Text style={styles.subtitle}>
          Management System
        </Text>

        {/* Nama Gudang */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            Gudang SyaJaya
          </Text>
        </View>

        {/* Deskripsi */}
        <Text style={styles.description}>
          Aplikasi mobile untuk membantu pengelolaan
          data dan aktivitas gudang.
        </Text>

        {/* Statistik */}
        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.number}>120</Text>
            <Text style={styles.label}>
              Barang Aktif
            </Text>
          </View>
        </View>

        {/* Identitas Mahasiswa */}
        <View style={styles.identity}>

          <View style={styles.identityRow}>
            <Text style={styles.identityText}>Nama</Text>
            <Text style={styles.colon}>:</Text>
            <Text style={styles.identityValue}>
              Allsasara
            </Text>
          </View>

          <View style={styles.identityRow}>
            <Text style={styles.identityText}>NIM</Text>
            <Text style={styles.colon}>:</Text>
            <Text style={styles.identityValue}>
              202413007
            </Text>
          </View>

          <View style={styles.identityRow}>
            <Text style={styles.identityText}>Prodi</Text>
            <Text style={styles.colon}>:</Text>
            <Text style={styles.identityValue}>
              Sistem Informasi
            </Text>
          </View>

        </View>

        {/* Tombol Mulai Aplikasi */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={mulaiAplikasi}
        >
          <Text style={styles.buttonText}>
            Mulai Aplikasi
          </Text>
        </Pressable>

        {/* Footer */}
        <Text style={styles.footer}>
          Modul 1 — Project Initialization
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#e8e2ee',
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 45,
    alignItems: 'center',
  },

  settings: {
    alignSelf: 'flex-end',
    width: 48,
    height: 48,
    borderRadius: 30,
    backgroundColor: '#0b0c0c',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },

  settingsText: {
    fontSize: 27,
    color: '#c0c0c0',
  },

  logo: {
    fontSize: 95,
    marginBottom: 25,
    marginTop: 5,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#164E63',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#614f69',
    marginTop: 12,
  },

  badge: {
    backgroundColor: '#b4b4b4',
    paddingHorizontal: 23,
    paddingVertical: 10,
    borderRadius: 30,
    marginTop: 18,
  },

  badgeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },

  description: {
    fontSize: 16,
    lineHeight: 27,
    color: '#718087',
    textAlign: 'center',
    marginTop: 32,
    marginBottom: 35,
  },

  stats: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },

  statCard: {
    width: '65%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#94869b',
    borderRadius: 19,
    paddingVertical: 22,
    alignItems: 'center',
  },

  number: {
    fontSize: 33,
    fontWeight: 'bold',
    color: '#5c5c5c',
  },

  label: {
    fontSize: 15,
    color: '#718087',
    marginTop: 5,
  },

  identity: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#E0EBE8',
    paddingVertical: 24,
    paddingHorizontal: 25,
    marginBottom: 38,
    alignItems: 'flex-start',
  },

  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    marginVertical: 7,
  },

  identityText: {
    fontSize: 15,
    color: '#758d8b',
    width: 65,
    textAlign: 'left',
  },

  colon: {
    fontSize: 15,
    color: '#758d8b',
    width: 25,
    textAlign: 'left',
  },

  identityValue: {
    flex: 1,
    fontSize: 15,
    color: '#000000',
    textAlign: 'left',
  },

  button: {
    width: '100%',
    height: 72,
    backgroundColor: '#9b7e97',
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonPressed: {
    backgroundColor: '#818f8d',
  },

  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  footer: {
    fontSize: 15,
    color: '#96A5A5',
    marginTop: 48,
    textAlign: 'center',
  },

});