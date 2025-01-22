import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import PrimaryText from './PrimaryText';
import GlobalStyle from '../../constants/GlobalStyle';
import {colors, commonStyles} from '../../utils/theme';

const Radio = ({gpl, setGpl}) => {
  return (
    <View style={styles.root}>
      <TouchableOpacity
        onPress={() => setGpl(true)}
        style={[
          styles.touchableOpacity,

          {
            borderColor: gpl ? colors.pri : GlobalStyle.Colors.DarkGrey,
          },
        ]}>
        <PrimaryText
          isColor={gpl ? colors.pri : GlobalStyle.Colors.LightGrey}
          isSemiBold
          onPress={() => setGpl(true)}
          isCenter
          isSizeMedium>
          GPL User
        </PrimaryText>
      </TouchableOpacity>

      <View style={{marginHorizontal: 8}} />

      <TouchableOpacity
        onPress={() => setGpl(true)}
        style={[
          styles.touchableOpacity,

          {
            borderColor: !gpl ? colors.pri : GlobalStyle.Colors.DarkGrey,
          },
        ]}>
        <PrimaryText
          isColor={
            !gpl ? GlobalStyle.Colors.black : GlobalStyle.Colors.LightGrey
          }
          isSemiBold
          onPress={() => setGpl(false)}
          isCenter
          isSizeMedium>
          Non GPL User
        </PrimaryText>
      </TouchableOpacity>
    </View>
  );
};

export default Radio;

const styles = StyleSheet.create({
  root: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '96%',
    alignSelf: 'center',
    marginTop: 12,
  },
  radio: {
    height: 14,
    width: 14,
    borderWidth: 1,
    borderRadius: 16,
    marginRight: 8,
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },

  touchableOpacity: {
    flex: 1,

    borderWidth: 1.6,
    borderRadius: 4,
    padding: 6,
  },
});
