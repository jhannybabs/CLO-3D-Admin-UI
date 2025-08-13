import { Link } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-lg font-bold mb-4">Welcome to Home</Text>

      {/* Link to Scanner Page */}
      <Link href="/pages/Scanner" asChild>
        <TouchableOpacity className="bg-blue-500 px-4 py-2 rounded-lg">
          <Text className="text-white">Open Scanner</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
