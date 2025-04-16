import React from 'react';
import {StyleSheet, Text, View, TouchableHighlight} from 'react-native';
import GlobalStyle, {neoFontFamily, size} from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';

import * as StringHelper from './../../utils/string.utils';
import PrimaryText from '../UI/PrimaryText';
import {colors, commonStyles} from '../../utils/theme';

export default function PDPendingProject_Item({itemData, handleAddPending}) {
  return (
    <View style={[styles.root, commonStyles.shadowElevation_2]}>
      <TouchableHighlight>
        <>
          <View style={styles.body}>
            <PrimaryText isSemiBold>PD Id : {itemData?.pdId}</PrimaryText>
          </View>
          <View style={styles.body}>
            <PrimaryText isSemiBold>
              Project Name :{' '}
              {StringHelper.GetMinifiedString(itemData?.projectName, 22)}
            </PrimaryText>
          </View>

          <PrimaryButton
            title={'Add Pending Review'}
            buttonStyles={styles.button}
            textStyles={styles.buttonText}
            onPress={handleAddPending}
          />
        </>
      </TouchableHighlight>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 8,
  },
  body: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderColor: '#CDCDCD',
    borderBottomWidth: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  button: {
    backgroundColor: colors.btn,
    borderRadius: 4,
    width: '48%',
    alignSelf: 'center',
    paddingVertical: 8,
    marginVertical: 8,
    elevation: 2,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: size.sm,
  },
});
