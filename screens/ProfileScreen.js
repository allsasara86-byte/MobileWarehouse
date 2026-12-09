
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

export default function ProfileScreen() {

  const nama = 'AllsaSara';
  const nim = '202413007';
  const prodi = 'Sistem Informasi';

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >

      {/* TOMBOL PENGATURAN */}

      <Pressable
        style={styles.settingsButton}
        onPress={() =>
          Alert.alert(
            'Pengaturan',
            'Menu pengaturan profil'
          )
        }
      >
        <Text style={styles.settingsIcon}>⚙</Text>
      </Pressable>

      {/* IDENTITAS PROFIL */}

      <View style={styles.profileHeader}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>S</Text>
        </View>

        <Text style={styles.profileName}>
          {nama}
        </Text>

        <Text style={styles.profileNim}>
          {nim}
        </Text>

        <Text style={styles.profileProdi}>
          {prodi}
        </Text>

      </View>

      {/* INFORMASI AKUN */}

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Informasi Akun
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Nama</Text>
          <Text style={styles.value}>{nama}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>NIM</Text>
          <Text style={styles.value}>{nim}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Program Studi</Text>
          <Text style={styles.value}>{prodi}</Text>
        </View>

      </View>

      {/* TENTANG APLIKASI */}

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Tentang Aplikasi
        </Text>

        <Text style={styles.description}>
          Mobile Warehouse Management System
          merupakan aplikasi pembelajaran React Native
          yang dikembangkan secara bertahap.
        </Text>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F7F3FA',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 45,
    paddingBottom: 30,
  },

  settingsButton: {
    position: 'absolute',
    top: 15,
    right: 20,
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#E8DFEF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#F0EAF5',
    zIndex: 1,
  },

  settingsIcon: {
    fontSize: 25,
    color: '#625078',
  },

  profileHeader: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 45,
  },

  avatar: {
    width: 125,
    height: 125,
    borderRadius: 65,
    backgroundColor: '#625078',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    fontSize: 48,
    color: '#FFFFFF',
    fontWeight: '500',
  },

  profileName: {
    fontSize: 25,
    fontWeight: '700',
    color: '#30263D',
    marginTop: 20,
    textAlign: 'center',
  },

  profileNim: {
    fontSize: 16,
    color: '#625078',
    marginTop: 8,
    fontWeight: '600',
  },

  profileProdi: {
    fontSize: 16,
    color: '#81778B',
    marginTop: 5,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: '600',
    color: '#30263D',
    marginBottom: 22,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EDE8F1',
  },

  label: {
    fontSize: 14,
    color: '#81778B',
  },

  value: {
    fontSize: 14,
    color: '#30263D',
    fontWeight: '500',
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 12,
  },

  description: {
    fontSize: 14,
    lineHeight: 23,
    color: '#81778B',
  },

});
