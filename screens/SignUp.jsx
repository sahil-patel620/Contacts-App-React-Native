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

const SignUp = () => {
  const navigation = useNavigation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isEmailExists, setIsEmailExists] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const submitHandler = () => {
    setIsLoading(true);
    console.log(firstName, lastName, email, password);
    checkEmail();
  };

  const checkEmail = () => {
    axios
      .get('https://contact-api-phi-drab.vercel.app/user/checkEmail/' + email)
      .then(res => {
        console.log(res.data);
        if (res.data.isAvailable) {
          console.log('user already exists');
          setIsEmailExists(true);
          setIsLoading(false);
        } else {
          console.log('new user');
          setIsEmailExists(false);
          // create new user
          createNewUser();
        }
      })
      .catch(err => {
        console.log(err);
        setIsLoading(false);
      });
  };

  const createNewUser = () => {
    axios
      .post('https://contact-api-phi-drab.vercel.app/user/signup', {
        firstName: firstName,
        lastName: lastName,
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
      <Text style={styles.heading}>Create Your Account</Text>
      <TextInput
        onChangeText={text => {
          setFirstName(text);
        }}
        style={styles.inputBox}
        placeholder="First Name"
      ></TextInput>
      <TextInput
        onChangeText={text => {
          setLastName(text);
        }}
        style={styles.inputBox}
        placeholder="Last Name"
      ></TextInput>
      <TextInput
        onChangeText={text => {
          setEmail(text);
        }}
        style={styles.inputBox}
        placeholder="Email"
      ></TextInput>
      {isEmailExists && (
        <Text style={styles.errorMsg}>Email already exists</Text>
      )}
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
          {isLoading && <ActivityIndicator color={'white'} />} Submit
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('login');
        }}
      >
        <Text style={styles.alreadyAccountText}>
          I have already my account |{' '}
          <Text style={styles.loginText}>logIn</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignUp;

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
