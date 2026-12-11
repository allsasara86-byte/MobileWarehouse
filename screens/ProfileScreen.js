
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function ProfileScreen() {

  return (
    <ScrollView style={styles.container}>

      <View style={styles.profileHeader}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            A
          </Text>
        </View>

        <Text style={styles.name}>
          Suhartini Allsa Sara
        </Text>

        <Text style={styles.nim}>
          202413007
        </Text>

        <Text style={styles.prodi}>
          Sistem Informasi
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Informasi Akun
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>Nama</Text>
          <Text style={styles.value}>Suhartini Allsa Sara</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>NIM</Text>
          <Text style={styles.value}>202413007</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Program Studi</Text>
          <Text style={styles.value}>Sistem Informasi</Text>
        </View>

      </View>

      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Tentang Aplikasi
        </Text>

        <Text style={styles.description}>
          Mobile Warehouse Management System
          merupakan aplikasi pembelajaran
          React Native yang dikembangkan
          secara bertahap.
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

  profileHeader: {
    alignItems: 'center',
    marginBottom: 25,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#68527C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
  },

  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#292333',
  },

  nim: {
    fontSize: 13,
    color: '#68527C',
    marginTop: 4,
  },

  prodi: {
    fontSize: 13,
    color: '#81788B',
    marginTop: 3,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#68527C',
    marginBottom: 15,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1EAF7',
  },

  label: {
    fontSize: 12,
    color: '#81788B',
  },

  value: {
    fontSize: 12,
    fontWeight: '700',
    color: '#342B40',
  },

  description: {
    fontSize: 13,
    lineHeight: 21,
    color: '#81788B',
  },

});
