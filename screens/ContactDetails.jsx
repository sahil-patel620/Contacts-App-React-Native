import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const ContactDetails = ({ route }) => {
  //   console.log('contact details:', route.params.data);

  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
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

  const handleDeleteContact = () => {
    axios
      .delete(
        'https://contact-api-phi-drab.vercel.app/contact/' +
          route.params.data._id,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          timeout: 15000, // ✅ important for slow server
        },
      )
      .then(res => {
        setModalVisible(false);
        navigation.navigate('home');
      })
      .catch(err => {
        console.log(err);
        setModalVisible(false);
        Alert.alert('Error', 'Something is Wrong');
      });
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Text style={styles.name}>
          {route.params.data.firstName} {route.params.data.lastName}
        </Text>
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.text}>Email: {route.params.data.email}</Text>
        <Text style={styles.text}>Address: {route.params.data.address}</Text>
        <Text style={styles.text}>Phone: {route.params.data.phone}</Text>
      </View>
      <View style={styles.btnContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('updateContact', { data: route.params.data });
          }}
          style={styles.btn}
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setModalVisible(true);
          }}
          style={[styles.btn, { backgroundColor: '#b71c11ff' }]}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>

        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}
        >
          <View style={styles.modalContainer}>
            <View style={styles.container}>
              <Text style={styles.modalHeading}>Are you sure ?</Text>
              <View style={styles.btnContainer}>
                <TouchableOpacity
                  onPress={handleDeleteContact}
                  style={styles.btn}
                >
                  <Text style={styles.btnText}>Yes</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setModalVisible(false);
                  }}
                  style={[styles.btn, { backgroundColor: 'red' }]}
                >
                  <Text style={styles.btnText}>No</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};

export default ContactDetails;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    backgroundColor: 'royalblue',
    width: '100%',
    padding: 30,
  },
  name: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  detailsContainer: {
    width: '100%',
    // backgroundColor:'green'
    padding: 30,
  },
  text: {
    fontSize: 18,
    marginTop: 10,
  },
  btnContainer: {
    width: '100%',
    // backgroundColor:"green",
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    width: '40%',
    backgroundColor: 'royalblue',
    padding: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontSize: 15,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: 'white',
    width: '90%',
    height: 200,
    padding: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalHeading: {
    fontSize: 25,
  },
});
