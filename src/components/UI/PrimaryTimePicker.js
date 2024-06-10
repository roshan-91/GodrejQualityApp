import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import GlobalStyle from "../../constants/GlobalStyle";
import PrimaryText from "./PrimaryText";
import { DateTimePickerModal } from "react-native-modal-datetime-picker";
import * as DateHelper from "./../../utils/datetime.utils";

const PrimaryTimePicker = ({
  label,
  time,
  dateMode,
  disabled,
  onTimePicked,
  timePicked,
  invalid
  
}) => {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const showDatePicker = () => {
    if (disabled) {
      return;
    }
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const submitHandler = (time) => {
    hideDatePicker();
    const convertedTime = DateHelper.formatTime(time);
    onTimePicked(convertedTime);
  };
  return (
    <View style={styles.mainContainer}>
      <TouchableOpacity style={styles.subCard} onPress={showDatePicker}>
        <PrimaryText isSizeMedium isBold style={[invalid && styles.invalidLabel]}>
          {`${label} :`}
        </PrimaryText>
      </TouchableOpacity>
      <TouchableOpacity onPress={showDatePicker}>
        <PrimaryText isColor={GlobalStyle.Colors.Accent} isSemiBold>
          {timePicked ? timePicked : "  --:-- --"}
        </PrimaryText>
      </TouchableOpacity>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode={dateMode}
        // date={defaultValueDate}
        onConfirm={submitHandler}
        onCancel={hideDatePicker}
      />
    </View>
  );
};

export default PrimaryTimePicker;

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  subCard: {
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  invalidLabel:{
    color:GlobalStyle.Colors.Error
  }
});
