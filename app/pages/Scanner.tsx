import type { CameraView as CameraViewType } from 'expo-camera';
import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useRef, useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function Scanner() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraViewType | null>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  if (!permission) return <View className="flex-1 bg-black" />;
  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <Text className="text-white mb-4">Camera permission is required</Text>
        <TouchableOpacity
          className="bg-white px-4 py-2 rounded-xl"
          onPress={requestPermission}
        >
          <Text>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (cameraRef.current) {
      const result = await cameraRef.current.takePictureAsync({
        quality: 1,
        skipProcessing: true,
      });
      if (result?.uri) setPhotoUri(result.uri);
    }
  };

  return (
    <View className="flex-1 bg-black">
      <CameraView
        ref={cameraRef}
        className="flex-1"
        facing="back"
        mode="picture"
      >
        <View className="absolute bottom-8 w-full items-center">
          <TouchableOpacity
            className="bg-white w-16 h-16 rounded-full border-4 border-gray-300"
            onPress={takePhoto}
          />
        </View>
      </CameraView>

      {photoUri && (
        <View className="absolute top-6 right-6 w-24 h-36 border border-white rounded-lg overflow-hidden">
          <Image source={{ uri: photoUri }} className="w-full h-full" />
        </View>
      )}
    </View>
  );
}
