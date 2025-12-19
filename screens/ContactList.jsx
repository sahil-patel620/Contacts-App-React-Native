import { View, Text, StyleSheet, TouchableOpacity, Alert, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/core';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';


const ContactList = () => {
  // const [token, setToken] = useState('');
  const navigation = useNavigation();
  const[contactList, setContactList] = useState([]);

  // useEffect(() => {
  //   loadToken();
  // },[]);

  useFocusEffect(
    React.useCallback(()=>{
      loadToken();
    },[])
  )
  const loadToken = async () => {
    try {
      const savedToken = await AsyncStorage.getItem('token');
      // console.log('TOKEN:', savedToken);
      await getContact(savedToken);
      // setToken(savedToken);
    } catch (e) {
      console.log('Token load error', e);
    }
  };

  const getContact =(token)=>{
    axios.get('https://contact-api-phi-drab.vercel.app/contact',{
      headers:{
        Authorization:`Bearer ${token}`,
      }
    })
    .then(res=>{
      // console.log(res.data.blogList);
      setContactList(res.data.blogList)
      console.log(contactList);
    })
    .catch(err=>{
      console.log(err);
      Alert.alert("Error", "Something went wrong....");
    })
  }

  return (
    <View style={styles.wrapper}>
     <FlatList showsVerticalScrollIndicator={false} style={styles.contactListContainer} data={contactList}
     renderItem={({item})=>(
      <TouchableOpacity onPress={()=>{navigation.navigate('contactDetails',{data:item})}} style={styles.contactItem}>
        <Text style={styles.fullName}>{item.firstName} {item.lastName}</Text>
        <Text style={styles.phone}>{item.phone}</Text>
      </TouchableOpacity>
     )}/>
    </View>
  );
};

export default ContactList;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactListContainer:{
    width:'100%',
    // backgroundColor:'red'
  },
  contactItem:{
    width:'100%',
    marginTop:8,
    padding:10,
    backgroundColor:'white'

  },
  fullName:{
    fontSize:18,
    color:"#333",
    fontWeight:'bold'
  },
  phone:{

  }
});
