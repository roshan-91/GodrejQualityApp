import React, { useState } from 'react';
import { StyleSheet, View, Image, TouchableOpacity, Alert } from 'react-native';
import Modal from 'react-native-modal';
import PrimaryText from './PrimaryText';
import PrimaryButton from './PrimaryButton';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../utils/theme';
import { DateTimePickerModal } from 'react-native-modal-datetime-picker';
import { convertToDateOnly } from '../../utils/datetime.utils';
import { handleError } from '../../utils/flashMsg';

const DatePickerModal = ({
  isVisible,
  onYesPress,
  closeModal,
  handleDate,
  handleEndDates,
  formValues,
  setDateValidationModal,
  handleDownLoadSnag , 
  handleClear
}) => {
  const [openStartDateModal, setOpenStartDateModal] = useState(false);
  const [openEndDateModal, setOpenEndDateModal] = useState(false);

  const handleStartDate = (date) => {
    handleDate(date);
    setOpenStartDateModal(false);
  };

  const handleEndDate = (date) => {
    if(formValues.startD == ''){
      Alert.alert("Please select start date first.")
      setOpenEndDateModal(false);
      return
    }
    if (new Date(date) < new Date(formValues.startD)) {
      Alert.alert("Invalid Date", "End date should not be earlier than start date.");
      setOpenEndDateModal(false);
      return;
    }
    handleEndDates(date);
    setOpenEndDateModal(false);
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={closeModal}
      backdropOpacity={0.3}
      style={styles.modal}
      animationIn='slideInUp'
      animationOut='slideOutDown'
      useNativeDriver={true}
    >
      <View style={styles.container}>
        <Image source={require('../../assets/cale.png')} style={styles.img} />
        <View style={styles.btnCard}>
        <TouchableOpacity style={styles.clearCard} onPress={handleClear}>
          <PrimaryText isSemiBold isWhite >Clear</PrimaryText> 
        </TouchableOpacity>
        <TouchableOpacity style={styles.clearCard} onPress={closeModal}>
          <PrimaryText isSemiBold isWhite >Cancel</PrimaryText> 
        </TouchableOpacity>
        </View>
        
        <PrimaryText isSemiBold>Start Date <PrimaryText  isSemiBold isDanger>*</PrimaryText></PrimaryText>
        <TouchableOpacity
          style={styles.dateContainer}
          onPress={() => setOpenStartDateModal(true)}
        >
          <PrimaryText isColor={colors.textGrey} isSemiBold>
            {formValues?.startD
              ? convertToDateOnly(formValues.startD)
              : 'Start Date'} 
          </PrimaryText>
          <Ionicons name='calendar-sharp' size={20} color={colors.pri} />
        </TouchableOpacity>

        <PrimaryText paddingTop={6} isSemiBold>End Date <PrimaryText  isSemiBold isDanger>*</PrimaryText></PrimaryText>

        <TouchableOpacity
          style={styles.dateContainer}
          onPress={() => setOpenEndDateModal(true)}
        >
          <PrimaryText isColor={colors.textGrey}  isSemiBold>
            {formValues?.endD
              ? convertToDateOnly(formValues.endD)
              : 'End Date'}
          </PrimaryText>
          <Ionicons name='calendar-sharp' size={20} color={colors.pri} />
        </TouchableOpacity>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            onPress={handleDownLoadSnag}
            buttonStyles={styles.button}
            transparent={true}
            title='Download'
          />
          
        </View>
      </View>

      <DateTimePickerModal
        isVisible={openStartDateModal}
        mode="date"
        onConfirm={handleStartDate}
        onCancel={() => setOpenStartDateModal(false)}
      />
      <DateTimePickerModal
        isVisible={openEndDateModal}
        mode="date"
        onConfirm={handleEndDate}
        onCancel={() => setOpenEndDateModal(false)}
      />
    </Modal>
  );
};

export default DatePickerModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },
  container: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 28,
    // alignItems: 'center',
    width: '80%',
  },
  dateContainer: {
    width: '100%',
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1.2,
    borderColor: colors.gray,
    marginTop: 8,
    justifyContent: 'space-between',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    width: '100%',
    justifyContent: 'space-between',
    paddingTop: 8,
    alignSelf:"center"
  },
  button: {
    padding: 10,
    borderRadius: 4,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width:"70%"

  },
  img: {
    height: 120,
    width: 120,
    resizeMode: 'contain',
    alignSelf:"center"
  },
  clearCard:{
    // justifyContent:"flex-end",
    // alignSelf:"flex-end",
   
    backgroundColor:colors.pri, 
    padding:4,
    borderRadius:4,
    paddingHorizontal:8,
    marginLeft:8

  },
  btnCard:{
    flexDirection:'row',
    justifyContent:"flex-end"
  }
});
