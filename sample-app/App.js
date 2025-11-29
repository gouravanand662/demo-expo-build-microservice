import React from 'react';
import { Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={{flex:1,alignItems:'center',justifyContent:'center'}}>
      <Text style={{fontSize:20, marginBottom:20}}>Demo Expo App</Text>
      <Button title="Hello" onPress={() => Alert.alert('Hello from demo app')} />
    </View>
  );
}
