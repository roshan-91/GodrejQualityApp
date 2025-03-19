import {StyleSheet, Text, View, TouchableHighlight, Alert} from 'react-native';

import React, {useState} from 'react';
import GlobalStyle, {neoFontFamily} from '../../constants/GlobalStyle';
import * as StringHelper from './../../utils/string.utils';
import PrimaryButton from '../UI/PrimaryButton';
import PrimaryText from '../UI/PrimaryText';
import {colors} from '../../utils/theme';
import Enums from '../../constants/Enums';

const TestRepo_Item = ({itemData, handleDelete, handleEdit}) => {
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility(currData => {
      return !currData;
    });
  };

  const getStatusColor = status => {
    switch (status) {
      case Enums.LIST_STATUS.DEFAULT:
        return colors.gray;
      case Enums.LIST_STATUS.DRAFT:
        return colors.gray;
      case Enums.LIST_STATUS.COMPLIANCE:
        return colors.blue;
      case Enums.LIST_STATUS.APPROVED:
        return colors.green;
      case Enums.LIST_STATUS.REJECT:
        return colors.error;
      case Enums.LIST_STATUS.FIX:
        return colors.Persimmon;
      default:
        return colors.btn;
    }
  };

  const statusColor = getStatusColor(itemData.Status);

  let buttonGroup = (
    <View style={{...styles.body, borderBottomWidth: 0}}>
      <PrimaryButton
        title="Delete"
        buttonStyles={styles.buttonDelete}
        textStyles={styles.buttonTextDelete}
        onPress={handleDelete}
      />
      <PrimaryButton
        title="Edit"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={handleEdit}
      />
    </View>
  );

  return (
    <View style={styles.root}>
      <TouchableHighlight
        style={[styles.header, {borderLeftColor: statusColor}]}
        onPress={toggleVisibility}
        x>
        <>
          <View>
            <PrimaryText isSemiBold paddingBottom={4}>
              Brand N. :{' '}
              {StringHelper.GetMinifiedString(itemData.BrandName, 15)}
            </PrimaryText>
            <PrimaryText isSemiBold paddingBottom={2}>
              Material N :{' '}
              {StringHelper.GetMinifiedString(itemData.MaterialName, 10)}
            </PrimaryText>
          </View>
          <View>
            <PrimaryText isSemiBold paddingBottom={4}>
              ID : {itemData.Id}
            </PrimaryText>
            <PrimaryText isSemiBold paddingBottom={2}></PrimaryText>
          </View>
        </>
      </TouchableHighlight>
      {detailsVisibility && (
        <TouchableHighlight>
          <>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                {' '}
                Brand approved : {itemData.BrandApprovedName}
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Test Type : {itemData.TestTypeName}
              </PrimaryText>
            </View>

            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Procurement BY : {itemData.ProcurmentName}
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Contractor N. : {itemData.Contractor}
              </PrimaryText>
            </View>
            <View style={styles.btnContainer}>{buttonGroup}</View>
          </>
        </TouchableHighlight>
      )}
    </View>
  );
};

export default TestRepo_Item;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    paddingHorizontal: 10,

    paddingVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 4,
    borderLeftWidth: 2.4,
    borderLeftColor: colors.btn,
  },
  btnContainer: {
    paddingVertical: 8,
  },
  headerTextPrimary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: 'open-sans-bold',
    fontSize: 18,
    paddingBottom: 5,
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
    // backgroundColor: GlobalStyle.Colors.Accent,
    borderRadius: 4,
    width: '48%',
    alignSelf: 'center',

    paddingVertical: 8,

    marginVertical: 4,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: 16,
  },
  buttonDelete: {
    backgroundColor: 'transparent',
    borderRadius: 3,
    width: '48%',
    alignSelf: 'center',
    borderColor: colors.btn,
    borderWidth: 1.2,
    paddingVertical: 8,
    marginVertical: 4,
  },
  buttonTextDelete: {
    color: GlobalStyle.Colors.Error,
    fontFamily: neoFontFamily.semibold,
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
