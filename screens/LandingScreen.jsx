import { View, Text, StyleSheet, Image } from 'react-native';
import React from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LandingPage = () => {

  const navigation = useNavigation();
  useFocusEffect(
      React.useCallback(()=>{
        AsyncStorage.getItem('token')
        .then(token=>{
          console.log(token);
          if(token){
            navigation.navigate('home');
          }else{
            navigation.navigate('login')
          }
        })
        .catch(err=>{
          console.log(err);
        })
      },[])
    )

  return (
    <View style={styles.wrapper}>      
        <Image style={styles.logo} source={require('./../assests/appLogo.png')}></Image>
      <Text style={styles.logoText}>Made with Love ❤️</Text>
    </View>
  );
};

export default LandingPage;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap:10,
  },
  logo:{
    height:100,
    width:100,
    resizeMode:'cover'
  },
  logoText:{
   fontSize:20
  }
});
