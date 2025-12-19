import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ContactDetails = ({ route }) => {
//   console.log('contact details:', route.params.data);

    const navigation = useNavigation();
  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Text style={styles.name}>
          {route.params.data.firstName} {route.params.data.lastName}
        </Text>
      </View>
      <View style={styles.container}>
        <Text style={styles.text}>Email: {route.params.data.email}</Text>
        <Text style={styles.text}>Address: {route.params.data.address}</Text>
        <Text style={styles.text}>Phone: {route.params.data.phone}</Text>
      </View>
      <View style={styles.btnContainer}>
        <TouchableOpacity onPress={()=>{navigation.navigate('updateContact', {data:route.params.data})}} style={styles.btn}>
            <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn,{backgroundColor:'#b71c11ff'}]}>
            <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>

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
  container: {
    width: '100%',
    // backgroundColor:'green'
    padding: 30,
  },
  text: {
    fontSize: 18,
    marginTop: 10,
  },
  btnContainer:{
    width:'100%',
    // backgroundColor:"green",
    padding:20,
    flexDirection:'row',
    justifyContent:'space-between'
  },
  btn:{
    width:'40%',
    backgroundColor:'royalblue',
    padding:20,
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center',
  },
  btnText:{
    color:'white',
    fontSize:15
  }
});
