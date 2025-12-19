import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';

const AddContact = () => {
  const [isLoading, setIsLoading] = useState(false);

  const navigation = useNavigation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [token, setToken] = useState(null);

  useEffect(() => {
    loadToken();
  }, []);

  const loadToken = async () => {
    try {
      const savedToken = await AsyncStorage.getItem('token');
      // console.log('TOKEN:', savedToken);
      setToken(savedToken);
    } catch (e) {
      console.log('Token load error', e);
    }
  };

  const submitHandler = async () => {
    // ✅ Validation
    if (!firstName || !lastName || !email || !phone || !address) {
      Alert.alert('Validation Error', 'Please fill all the fields');
      return;
    }

    if (!token) {
      Alert.alert('Auth Error', 'Please login again');
      return;
    }

    try {
      setIsLoading(true);

      const res = await axios.post(
        'https://contact-api-phi-drab.vercel.app/contact',
        {
          firstName,
          lastName,
          email,
          address,
          phone,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          timeout: 15000, // ✅ important for slow server
        },
      );

      console.log('RESPONSE:', res.data);

      Alert.alert('Success', 'New Contact Added Successfully');
      navigation.navigate('Contact List');

      // ✅ Clear form
      setFirstName('');
      setLastName('');
      setEmail('');
      setAddress('');
      setPhone('');
    } catch (err) {
      console.log('ERROR:', err.response?.data || err.message);

      if (err.code === 'ECONNABORTED' || err.response?.status === 504) {
        Alert.alert('Server Slow', 'Please try again');
      } else {
        Alert.alert('Error', 'Something went wrong');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.formContainer}>
        <TextInput
          value={firstName}
          onChangeText={setFirstName}
          style={styles.inputBox}
          placeholder="First Name"
        />

        <TextInput
          value={lastName}
          onChangeText={setLastName}
          style={styles.inputBox}
          placeholder="Last Name"
        />

        <TextInput
          value={email}
          onChangeText={setEmail}
          style={styles.inputBox}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          value={address}
          onChangeText={setAddress}
          style={styles.inputBox}
          placeholder="Address"
        />

        <TextInput
          value={phone}
          onChangeText={setPhone}
          style={styles.inputBox}
          placeholder="Phone"
          keyboardType="phone-pad"
          maxLength={10}
        />

        <TouchableOpacity
          onPress={submitHandler}
          style={styles.submitBtn}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.submitBtnText}>Add</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AddContact;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
  },
  inputBox: {
    backgroundColor: '#dfe8f9',
    margin: 5,
    width: '90%',
    padding: 12,
    borderRadius: 5,
    fontSize: 15,
  },
  formContainer: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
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
    fontWeight: '600',
  },
});
