import { StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { DateTimePickerModal } from "react-native-modal-datetime-picker";
import  Ionicons  from "react-native-vector-icons/Ionicons";

import GlobalStyle, { size } from "../../constants/GlobalStyle.js";
import InputContainer from "./InputContainer.js";
import * as DateHelper from "./../../utils/datetime.utils";

export default function PrimaryDatePicker({
  invalid,
  dateMode,
  defaultValue = "",
  onDatePicked,
  disabled = false,
  labelText,
  selectedText
}) {
  const defaultValueDate = DateHelper.ConvertToDate(defaultValue, "DD-MM-YYYY");
  defaultValue = defaultValue?.length === 0 ? "Select Date" : defaultValue;

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [datePicked, setDatePicked] = useState(selectedText);



  const showDatePicker = () => {
    if (disabled) {
      return;
    }
  
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const submitHandler = (date) => {
    hideDatePicker();
    const formatedDate = DateHelper.ConvertToUserFormat(date, "-");
    setDatePicked(formatedDate);
    onDatePicked(formatedDate);
  };
 

  return (
    <InputContainer
      label={labelText ? labelText : "Proposed date of closure"}
      invalid={invalid}
      customStyle={{ ...styles.inputStyles }}
    >
      <View style={styles.container}>
        <Text
          style={[styles.label, invalid && styles.invalidLabel]}
          onPress={showDatePicker}
        >
          {  selectedText  ? selectedText : "Select Date"}
        </Text>
        <Ionicons
          name="calendar-sharp"
          onPress={showDatePicker}
          size={30}
          color={GlobalStyle.Colors.Accent}
        />
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode={dateMode}
          
        
      
          date={defaultValueDate}
          onConfirm={submitHandler}
          onCancel={hideDatePicker}
        />
      </View>
    </InputContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    borderColor: GlobalStyle.Colors.LightGrey,
    borderBottomWidth: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingBottom: 5,
  },
  label: {
    fontSize: 17,
    color: GlobalStyle.Colors.Primary,
    fontFamily: "open-sans-bold",
    flex: 1,
  },
  invalidLabel: {
    //color: GlobalStyle.Colors.Error,
  },
  inputStyles: {
    container: {
      marginBottom: 4,
    },
    label: {
      fontSize: size.sm,
    },
  },
});
