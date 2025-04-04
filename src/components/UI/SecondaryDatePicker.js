import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import React, {useState} from 'react';
import {DateTimePickerModal} from 'react-native-modal-datetime-picker';
import PrimaryText from './PrimaryText';
import {colors, commonStyles} from '../../utils/theme';
import * as DateHelper from './../../utils/datetime.utils';

const SecondaryDatePicker = ({
  label,
  placeholder,
  onDatePicked,
  selectedValue,
}) => {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);

  const handleConfirm = date => {
    hideDatePicker();
    const formattedDate = DateHelper.ConvertToSqlFormat(date, '-');
    onDatePicked && onDatePicked(formattedDate);
  };

  return (
    <View style={styles.card}>
      <PrimaryText size_12 isSemiBold>
        {label} *
      </PrimaryText>
      <TouchableOpacity
        style={[styles.innerCard, commonStyles.shadowElevation_5]}
        onPress={showDatePicker}>
        <PrimaryText
          size_12
          isColor={selectedValue ? colors.black : colors.gray}
          isSemiBold>
          {selectedValue || placeholder}
        </PrimaryText>
        <Image
          source={require('../../assets/Icons/calender.png')}
          style={styles.img}
        />
      </TouchableOpacity>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        maximumDate={new Date()}
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
    </View>
  );
};

export default SecondaryDatePicker;

const styles = StyleSheet.create({
  card: {
    flex: 1,
  },
  innerCard: {
    padding: 8,
    borderRadius: 4,
    backgroundColor: colors.white,
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  img: {
    height: 20,
    width: 20,
  },
});
