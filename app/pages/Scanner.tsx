import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useRef, useState } from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";

export default function Scanner() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const takePhoto = async () => {
    if (cameraRef.current && 'takePictureAsync' in cameraRef.current) {
      const result = await cameraRef.current.takePictureAsync({
        quality: 1,
        skipProcessing: true,
      });
      if (result?.uri) {
        setPhotoUri(result.uri);
      }
    }
  };

  const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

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

  return (
    <View className="flex-1 bg-black">
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing="front"
      />
      <Image
        source={require("../../assets/images/shirt.jpeg")}
        style={{
          position: "absolute",
          top: screenHeight / 2 - 150,
          left: screenWidth / 2 - 150,
          width: 300,
          height: 300,
          resizeMode: "contain",
        }}
      />
      <View style={{ position: "absolute", bottom: 32, width: "100%", alignItems: "center" }}>
        <TouchableOpacity
          style={{ backgroundColor: "white", width: 64, height: 64, borderRadius: 32, borderWidth: 4, borderColor: "#d1d5db" }}
          onPress={takePhoto}
        />
      </View>
      {photoUri && (
        <View style={{ position: "absolute", top: 24, right: 24, width: 96, height: 144, borderWidth: 1, borderColor: "white", borderRadius: 12, overflow: "hidden" }}>
          <Image source={{ uri: photoUri }} style={{ width: "100%", height: "100%" }} />
        </View>
      )}
    </View>
  );
}
