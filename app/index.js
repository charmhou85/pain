import React, { useState } from 'react';
import { View, Text, Button, Image, ScrollView, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.status !== 'granted') {
      Alert.alert('權限不足', '需要相冊存取權限才能選擇照片。');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaType: 'photo',
      quality: 0.8,
      allowsEditing: false,
    });

    const assets = result.assets || (result.uri ? [{ uri: result.uri }] : []);
    console.log('[pickImage] result', result, 'assets', assets);
    if (!result.canceled && assets.length > 0) {
      const chosen = assets[0];
      setSelectedPhoto(chosen.uri);
    }
  };

  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (permissionResult.status !== 'granted') {
      Alert.alert('權限不足', '需要相機權限才能拍照。');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaType: 'photo',
      quality: 0.8,
      allowsEditing: false,
    });

    const assets = result.assets || (result.uri ? [{ uri: result.uri }] : []);
    console.log('[takePhoto] result', result, 'assets', assets);
    if (!result.canceled && assets.length > 0) {
      const taken = assets[0];
      setSelectedPhoto(taken.uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>我的相簿</Text>

      <View style={styles.buttonRow}>
        <Button title="從相簿新增照片" onPress={pickImage} />
        <View style={styles.spacer} />
        <Button title="直接拍照" onPress={takePhoto} />
      </View>

      <Text style={styles.subTitle}>已新增照片 ({photos.length})</Text>

      {selectedPhoto && (
        <View style={styles.confirmBox}>
          <Text style={styles.subTitle}>已選擇照片，請確認新增</Text>
          <Image source={{ uri: selectedPhoto }} style={styles.preview} />
          <Button
            title="確定新增照片"
            onPress={() => {
              setPhotos((prev) => [...prev, selectedPhoto]);
              setSelectedPhoto(null);
            }}
          />
        </View>
      )}

      <ScrollView contentContainerStyle={styles.gallery}>
        {photos.length === 0 ? (
          <Text style={styles.emptyText}>目前還沒新增照片，可按上方按鈕開始。</Text>
        ) : (
          photos.filter(Boolean).map((uri, idx) => (
            <Image key={`${uri}-${idx}`} source={{uri}} style={styles.photo} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  subTitle: {
    fontSize: 18,
    marginVertical: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  spacer: {
    width: 12,
  },
  gallery: {
    width: '100%',
    alignItems: 'center',
  },
  photo: {
    width: '100%',
    height: 250,
    marginBottom: 12,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  confirmBox: {
    width: '100%',
    marginBottom: 16,
    padding: 10,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
  },
  preview: {
    width: '100%',
    height: 200,
    marginVertical: 12,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  emptyText: {
    color: '#666',
    fontSize: 16,
    marginTop: 24,
    textAlign: 'center',
  },
});
