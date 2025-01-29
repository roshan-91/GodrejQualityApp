import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableWithoutFeedback,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import RadioButtons from './../UI/RadioButton/radio-buttons';
import GlobalStyle from './../../constants/GlobalStyle';
import PrimaryText from './PrimaryText';
import {color} from 'native-base/lib/typescript/theme/styled-system';
import {colors} from '../../utils/theme';

function renderOption(option, selected, onSelect, index) {
  let selectedOption;

  selectedOption = selected;
  // if(Enums.AUDIT_LIST_TYPE.ONLINE_HISTORY)
  // if (selected == "true") {
  //   selectedOption = 'PASS'
  // }
  //  else if (selected == "false") {
  //   selectedOption = 'FAIL'
  // }
  // else if (selectedOption == null) {
  //   selectedOption = 'NA'
  // }

  const textStyle = {
    color: 'black',
    flex: 2,
    fontSize: 14,
    alignSelf: 'center',
    padding: 0,
  };
  const baseStyle = {
    flexDirection: 'row',
    width: '33.3%',
    paddingHorizontal: 15,
  };
  let style = baseStyle;
  let checkMarkColor;

  if (selected) {
    checkMarkColor = GlobalStyle.Colors.Success;
  } else {
    checkMarkColor = '#E6E6E6';
  }

  let borderColor;
  let textColor;

  if (option === selectedOption) {
    switch (option) {
      case 'PASS':
        borderColor = colors.green;
        textColor = colors.white;

        break;

      case 'FAIL':
        borderColor = colors.error;
        textColor = colors.white;
        break;
      case 'YES':
        borderColor = colors.green;
        textColor = colors.white;

        break;

      case 'NO':
        borderColor = colors.error;
        textColor = colors.white;
        break;
      case 'NA':
        borderColor = colors.info;
        textColor = colors.white;
        break;
      default:
        borderColor = '#000';
        textColor = 'black';
    }
  } else {
    borderColor = colors.textGrey;
    textColor = 'black';
  }

  return (
    <TouchableWithoutFeedback onPress={onSelect} key={index}>
      <View style={style}>
        <View
          style={{
            borderColor: borderColor,
            backgroundColor:
              option === selectedOption ? borderColor : 'transparent',
            borderWidth: 2,
            borderRadius: 4,
            fontWeight: 'bold',
            // width:20,
            // height:20,
            padding: 4,
            width: 80,
            marginHorizontal: 5,

            alignSelf: 'center',
          }}>
          <Text style={[textStyle, {color: textColor}]}>{option}</Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

function renderContainer(options) {
  return (
    <View
      style={{
        padding: 5,
        flexDirection: 'row',
      }}>
      {options}
    </View>
  );
}

export default function PrimaryRadioList({
  options,
  onRadioValueChange,
  radioValue,
  freezeControls,
  type,
}) {
  return (
    <View style={{flex: 1, padding: 5}}>
      <RadioButtons
        options={options}
        onSelection={onRadioValueChange}
        selectedOption={radioValue}
        renderOption={renderOption}
        renderContainer={renderContainer}
      />
    </View>
  );
}
