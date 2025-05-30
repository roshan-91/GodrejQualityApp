import {StyleSheet, Text, View, TouchableHighlight, Alert} from 'react-native';
import React, {useState} from 'react';
import GlobalStyle, {neoFontFamily} from '../../constants/GlobalStyle';
import * as StringHelper from './../../utils/string.utils';
import PrimaryButton from '../UI/PrimaryButton';
import {ConvertToUserFormat} from '../../utils/datetime.utils';
import PrimaryText from '../UI/PrimaryText';
import {colors, commonStyles} from '../../utils/theme';

const UpcomingAudit_list_Item = ({itemData, onNextPress}) => {
  itemData = itemData.item;
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility(currData => {
      return !currData;
    });
  };
  const endDate = new Date(itemData.EndDate);
  const currentDate = new Date();
  currentDate.setDate(currentDate.getDate() + 1);

  if (endDate < currentDate.toISOString()) {
    Alert.alert(
      'End Date Error',
      'Please refresh all the data from main menu as the end date of planner is earlier than the current date.',
    );
  }

  return (
    <View style={styles.root}>
      <TouchableHighlight
        style={[
          commonStyles.shadowElevation_2,
          {...styles.header, borderLeftColor: colors.draft},
        ]}
        onPress={toggleVisibility}>
        <View style={styles.card}>
          <View>
            <PrimaryText
              size_12
              isSemiBold
              isColor={
                itemData.AuditPlannerTypeId == 1 ? colors.pri : colors.btn
              }
              paddingBottom={4}>
              {itemData.AuditPlannerTypeId == 1 ? 'Normal' : 'Snag'}
            </PrimaryText>
            <PrimaryText isSemiBold paddingBottom={4}>
              {StringHelper.GetMinifiedString(itemData.ProjectName, 15)}
            </PrimaryText>
            <PrimaryText isSemiBold>
              Start D. : {ConvertToUserFormat(itemData.StartDate)}
            </PrimaryText>
          </View>
          <View>
            <PrimaryText isSemiBold paddingBottom={4}>
              ID : {itemData.OnlineId}
            </PrimaryText>
            <PrimaryText isSemiBold>
              End D. : {ConvertToUserFormat(itemData.EndDate)}
            </PrimaryText>
          </View>
        </View>
      </TouchableHighlight>
      {detailsVisibility && (
        <TouchableHighlight style={{backgroundColor: colors.white}}>
          <>
            <View style={styles.body}>
              <PrimaryText>Phase : {itemData.PhaseName}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText>Tower : {itemData.TowerName}</PrimaryText>
            </View>
            <View style={styles.btnContainer}>
              <PrimaryButton
                title="Next"
                buttonStyles={styles.button}
                textStyles={styles.buttonText}
                onPress={onNextPress}
              />
            </View>
          </>
        </TouchableHighlight>
      )}
    </View>
  );
};

export default UpcomingAudit_list_Item;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: 'space-between',
    borderRadius: 4,
    borderLeftWidth: 4,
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
    borderBottomWidth: 1,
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

    paddingVertical: 4,

    marginVertical: 8,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: 14,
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
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  radio: {
    height: 12,
    width: 12,
    borderWidth: 0.2,
    position: 'absolute',
    top: 0,
    right: 0,
    borderRadius: 18,
  },
});
