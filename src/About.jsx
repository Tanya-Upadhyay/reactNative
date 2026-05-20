import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function About() {
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-white px-4 py-6">
        <View>
          <Text>About</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default About;

