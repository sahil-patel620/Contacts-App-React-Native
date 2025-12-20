import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import {
  createStaticNavigation,
  NavigationContainer,
} from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignUp from './screens/SignUp';
import Login from './screens/Login';
import Home from './screens/Home';
import Chat from './screens/Chat';
import ContactDetails from './screens/ContactDetails';
import UpdateContact from './screens/UpdateContact';
import LandingScreen from './screens/LandingScreen';


const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown:false}} initialRouteName='landingScreen'>
        <Stack.Screen name='landingScreen' component={LandingScreen}/>
        <Stack.Screen name='login' component={Login}/>
        <Stack.Screen name='signup' component={SignUp}/>
        <Stack.Screen name='home' component={Home}/>
        <Stack.Screen name='contactDetails' component={ContactDetails}/>
        <Stack.Screen name='updateContact' component={UpdateContact}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({
    wrapper:{
        flex:1
    }
})
