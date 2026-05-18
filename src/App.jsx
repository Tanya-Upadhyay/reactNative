import React from 'react';
import { StatusBar, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-white px-4 py-6">
        <StatusBar barStyle="dark-content" />

        <View className="bg-blue-600 p-6 rounded-2xl shadow-lg">
          <Text className="text-white text-3xl font-bold">
            Welcome, Tanya!
          </Text>
          <Text className="text-white text-base mt-2">
            Your app is ready and working with NativeWind.
          </Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
