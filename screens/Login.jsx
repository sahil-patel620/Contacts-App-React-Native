import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/core';
import axios from 'axios';
import AsyncStorage, {
  createAsyncStorage,
} from '@react-native-async-storage/async-storage';

const Login = () => {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const submitHandler = () => {
    setIsLoading(true);
    // console.log(email, password);
    axios
      .post('https://contact-api-phi-drab.vercel.app/user/login', {
        email: email,
        password: password,
      })
      .then(res => {
        console.log(res.data);
        storeData(res.data.token, res.data.firstName);
        setIsLoading(false);
        navigation.navigate('home');
      })
      .catch(err => {
        console.log(err);
        setIsLoading(false);
        Alert.alert('Error', 'Something is wrong');
      });
  };

  const storeData = async (token, firstName) => {
    try {
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('firstName', firstName);
      console.log('data stored');
    } catch (e) {
      console.log('failed to store data');
    }
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Login With Your Account</Text>
      <TextInput
        onChangeText={text => {
          setEmail(text);
        }}
        style={styles.inputBox}
        placeholder="Email"
      ></TextInput>
      <TextInput
        secureTextEntry={true}
        onChangeText={text => {
          setPassword(text);
        }}
        style={styles.inputBox}
        placeholder="Password"
      ></TextInput>
      <TouchableOpacity onPress={submitHandler} style={styles.submitBtn}>
        <Text style={styles.submitBtnText}>
          {isLoading && <ActivityIndicator color={'white'} />} LogIn
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('signup');
        }}
      >
        <Text style={styles.alreadyAccountText}>
          I have already my account |{' '}
          <Text style={styles.loginText}>signUp</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  heading: {
    fontSize: 20,
    color: 'royalblue',
    marginBottom: 15,
    marginTop: 120,
    fontWeight:500
  },
  inputBox: {
    backgroundColor: '#dfe8f9',
    marginTop: 10,
    width: '90%',
    padding: 12,
    borderRadius: 5,
    fontSize: 15,
  },
  submitBtn: {
    backgroundColor: 'royalblue',
    width: '90%',
    height: 50,
    marginTop: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitBtnText: {
    color: 'white',
    fontSize: 17,
  },
  alreadyAccountText: {
    marginTop: 10,
    fontSize: 15,
  },
  loginText: {
    color: 'royalblue',
    fontWeight: 'bold',
  },
  errorMsg: {
    color: 'red',
    fontSize: 15,
    marginTop: 5,
    marginBottom: 5,
  },
});
