import React from 'react';
import { Button, StatusBar, Text, View, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import image11 from  "../assets/Screenshot 2024-12-23 161120.png";




function App() {
  const [bgClass, setBgClass] = React.useState('bg-green-600');

  const toggleBackground = () => {
    setBgClass(current => (current === 'bg-green-600' ? 'bg-blue-600' : 'bg-green-600'));
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-white px-4 py-6">
        <StatusBar barStyle="dark-content" />
      <Image source={image11} className='rounded-md mb-500 flex items-center justify-center'/>



        <View className={`${bgClass} p-6 rounded-2xl shadow-lg`}>
          <Text className="text-white text-3xl font-bold">Welcome, Tanya & Shivangi!</Text>
          <Text className="text-white text-base mt-2">
            Your app is ready and working with NativeWind.
          </Text>
        </View>

        <View className="mt-6 rounded-2xl overflow-hidden">
          <Button title="Change Welcome Box Color" onPress={toggleBackground} color="#ef4444" />
          
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
