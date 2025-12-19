import { View, Text, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  createStaticNavigation,
  NavigationContainer,
  useNavigation,
} from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ContactList from './ContactList';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AddContact from './AddContact';

const Tab = createMaterialTopTabNavigator();

const Home = () => {
  const[firstName, setFirstName] = useState('');

  const navigation = useNavigation();

  useEffect(()=>{
    getData();
  },[firstName])

  const getData = async()=>{
    const fName = await AsyncStorage.getItem('firstName');
    setFirstName(fName);
  }

  const handleLogout=()=>{
    AsyncStorage.clear();
    navigation.navigate('login');
  }
  return (
    <>
    <StatusBar hidden={true}></StatusBar>
      <View style={styles.header}>
        <Text style={styles.firstName}>{firstName}</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>
      </View>
      <Tab.Navigator>
        <Tab.Screen name="Contact List" component={ContactList} />
        <Tab.Screen name="Add Contact" component={AddContact} />
      </Tab.Navigator>
    </>
  );
};

export default Home;

const styles= StyleSheet.create({
  header:{
    width:'100%',
    backgroundColor:'royalblue',
    height:100,
    padding:15,
    justifyContent:'space-between',
    flexDirection:'row',
    alignItems:'center'
  },
  firstName:{
    color:'white',
    fontSize:25,
    textTransform:'capitalize'
  },
  logoutBtn:{
    backgroundColor:"red",
    width:'20%',
    height:30,
    justifyContent:'center',
    alignItems:'center',
    borderRadius:5,
    marginTop:5
  },
  btnText:{
    color:'white'
  }
})
