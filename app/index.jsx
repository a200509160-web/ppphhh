import React, { useState, useEffect } from 'react';
import { Button, Image, View, Alert, Text, ScrollView, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';

export default function DiaryEditor() {
const [image, setImage] = useState(null);  const [savedPath, setSavedPath] = useState('');

  const pickImage = async () => {
     console.log('按鈕已點擊，正在請求權限...');
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
     console.log('權限不足', '需要相簿權限才能選取圖片');
      return;
    }
    console.log('權限已取得，正在開啟相簿...');
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });
    console.log('選擇結果:', result);
    if (!result.canceled) {
      const sourceUri = result.assets[0].uri;
      setImage(sourceUri);
      console.log('取得圖片路徑:', selectedUri);
      saveImageLocally(sourceUri);
    }
  };

  const saveImageLocally = async (uri) => {
    try {
      const fileName = `user_photo_${Date.now()}.jpg`;
      const destPath = FileSystem.documentDirectory + fileName;

      await FileSystem.copyAsync({
        from: uri,
        to: destPath
      });

      setSavedPath(destPath);
      Alert.alert('儲存成功', '照片已存入 APP 永久資料夾');
      console.log('永久路徑:', destPath);
    } catch (error) {
      console.log(error);
      Alert.alert('儲存失敗', '無法儲存照片到本機');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>我的簡單相簿 APP</Text>
      
      <Button title="從相簿選取照片" onPress={pickImage} color="#2196F3" />

      {image && (
        <View style={styles.imageContainer}>
          <Text style={styles.label}>目前選取：</Text>
          <Image source={{ uri: image }} style={styles.image} />
        </View>
      )}

      {savedPath ? (
        <View style={styles.infoContainer}>
          <Text style={styles.successText}>✅ 已永久儲存至本機</Text>
          <Text style={styles.pathText} numberOfLines={2}>
            路徑: {savedPath}
          </Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  imageContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  label: {
    marginBottom: 10,
    color: '#666',
  },
  image: {
    width: 300,
    height: 225,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  infoContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e8f5e9',
    borderRadius: 10,
    width: '100%',
  },
  successText: {
    color: '#2e7d32',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  pathText: {
    fontSize: 10,
    color: '#999',
    marginTop: 5,
    textAlign: 'center',
  },
});
 