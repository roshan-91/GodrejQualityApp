import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import PrimaryText from './PrimaryText';
import PrimaryButton from './PrimaryButton';

const YesNoModal = ({ isVisible, onYesPress, onNoPress, message , image , closeModal }) => {
  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={closeModal}
      
    
      backdropOpacity={0.3}
      style={styles.modal}
      animationIn='slideInUp'
      animationOut='slideOutDown'
      animationInTiming={800}
      animationOutTiming={800}
      useNativeDriver={true}>
      <View style={styles.container}>
        <Image source={image} style={styles.img}/>
        <PrimaryText size_16 isSemiBold paddingTop={8}>{message}</PrimaryText>
        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={closeModal}  buttonStyles={styles.button} transparent={true} title='No'/>
          <PrimaryButton  onPress={onYesPress} buttonStyles={styles.button}  title='Yes'/>
          
        </View>
      </View>
    </Modal>
  );
};

export default YesNoModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    backgroundColor: 'white',
    padding: 20,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    width:'90%',
    paddingTop:8
  },
  button: {

    padding: 10,
    borderRadius: 5,
    marginHorizontal: 10,
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  img:{
    height:52,
    width:52,
    objectFit:"contain"
  }
});
