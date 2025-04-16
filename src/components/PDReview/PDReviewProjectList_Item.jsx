import React from 'react';
import {StyleSheet, Text, View, TouchableHighlight} from 'react-native';
import GlobalStyle, {neoFontFamily, size} from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';

import * as StringHelper from './../../utils/string.utils';
import PrimaryText from '../UI/PrimaryText';
import {colors, commonStyles} from '../../utils/theme';

export default function PDReviewProjectList_Item({
  itemData,
  handleAddPDReview,
}) {
  itemData = itemData?.item;

  return (
    <View style={[styles.root, commonStyles.shadowElevation_5]}>
      <TouchableHighlight>
        <>
          <View style={styles.body}>
            <PrimaryText isSemiBold>PD Id : {itemData.pdId}</PrimaryText>
          </View>
          <View style={styles.body}>
            <PrimaryText isSemiBold>
              Project Name :{' '}
              {StringHelper.GetMinifiedString(itemData?.projectName, 22)}
            </PrimaryText>
          </View>

          <PrimaryButton
            title={'Add PD Review'}
            buttonStyles={styles.button}
            textStyles={styles.buttonText}
            onPress={handleAddPDReview}
          />
        </>
      </TouchableHighlight>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,

    borderColor: colors.gray,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: colors.white,
  },
  header: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 3,
    borderBottomColor: GlobalStyle.Colors.Error,
    borderBottomWidth: 5,
  },
  headerTextPrimary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: 'open-sans-bold',
    fontSize: 18,
    paddingBottom: 5,
    borderBottomColor: '#CCCCCC',
    borderBottomWidth: 1,
  },
  headerTextSecondary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: 'open-sans-bold',
    fontSize: 16,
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
  bodyText: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: 'open-sans',
    fontSize: 16,
  },
  bodyTextBold: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: 'open-sans-bold',
    fontSize: 16,
  },
  button: {
    borderRadius: 8,
    width: '48%',
    alignSelf: 'center',

    paddingVertical: 8,
    marginVertical: 8,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: size.sm,
  },
  buttonDelete: {
    backgroundColor: 'transparent',
    borderRadius: 8,
    width: '48%',
    alignSelf: 'center',
    borderColor: GlobalStyle.Colors.Error,
    borderWidth: 1.2,
    paddingVertical: 8,
    marginVertical: 4,
  },
  buttonTextDelete: {
    color: GlobalStyle.Colors.Error,
    fontFamily: 'open-sans',
    fontSize: 16,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderRadius: 3,
    width: '48%',
    alignSelf: 'center',
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1.5,
    padding: 3,
  },
  buttonTextSecondary: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: 'open-sans',
    fontSize: 20,
  },
  onlineStatusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  onlineIndicator: {
    minHeight: 20,
    minWidth: 20,
    borderRadius: 20,
  },
});
