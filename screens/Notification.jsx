import { View, Text, StyleSheet, Button } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const Notification = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.notificationWrapper}>
      <Text>This is Notification Screen</Text>
      {/* <Text>{route.params.notice}</Text>
      <Text>{route.params.msg}</Text> */}
      <Button
        title="home"
        // onPress={() => {
        //   navigation.navigate('home');
        // }}
      />
    </View>
  );
};

export default Notification;

const styles = StyleSheet.create({
  notificationWrapper: {
    flex: 1,
    // backgroundColor:"red",
    padding: 20,
  },
});
