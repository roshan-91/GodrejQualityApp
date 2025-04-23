import React, {useState} from 'react';
import {StyleSheet, Text, View, TouchableHighlight} from 'react-native';
import GlobalStyle, {neoFontFamily, size} from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import Enums from '../../constants/Enums';
import * as StringHelper from './../../utils/string.utils';
import PrimaryText from '../UI/PrimaryText';
import {getMonthName} from '../../utils/uiHelper.utils';
import {
  ConvertToSqlFormat,
  ConvertToUserFormat,
} from '../../utils/datetime.utils';
import {colors, commonStyles} from '../../utils/theme';

const PDReviewHistorySubItem = ({itemData, reviewNumber, handleEditPress}) => {
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility(currData => {
      return !currData;
    });
  };

  return (
    <View style={styles.root}>
      <TouchableHighlight
        style={[commonStyles.shadowElevation_2, {...styles.header}]}
        onPress={toggleVisibility}>
        <>
          <View>
            <PrimaryText isSemiBold paddingBottom={4}>
              Review Date :{' '}
              {itemData.reviewDate
                ? ConvertToUserFormat(itemData.reviewDate)
                : '---'}
            </PrimaryText>
          </View>
          <View>
            <PrimaryText isSemiBold paddingBottom={4}>
              Review ID : {itemData.reviewId || '---'}
            </PrimaryText>
          </View>
        </>
      </TouchableHighlight>

      <TouchableHighlight style={{backgroundColor: colors.white}}>
        <>
          <View style={styles.body}>
            <PrimaryText isSemiBold paddingBottom={4}>
              Filled : {itemData.isFilled ? 'Yes' : 'No'}
            </PrimaryText>
          </View>
          <View style={styles.body}>
            <PrimaryText isSemiBold>
              Project Name :{' '}
              {StringHelper.GetMinifiedString(itemData?.projectName, 12)}{' '}
            </PrimaryText>
          </View>

          <View style={styles.body}>
            <PrimaryText isSemiBold>
              Action to Meet QSI :{' '}
              {StringHelper.GetMinifiedString(itemData?.actiontoMeetQSI, 12) ||
                '---'}
            </PrimaryText>
          </View>

          <View style={styles.body}>
            <PrimaryText isSemiBold>
              key Takeaways :{' '}
              {StringHelper.GetMinifiedString(itemData?.keyTakeaways, 12) ||
                '---'}
            </PrimaryText>
          </View>

          <View style={styles.body}>
            <PrimaryText isSemiBold>
              Quality Issues Discussed :{' '}
              {StringHelper.GetMinifiedString(
                itemData?.qualityIssuesDiscussed,
                12,
              ) || '---'}
            </PrimaryText>
          </View>

          {/* <View style={styles.body}>
            <PrimaryText isSemiBold>
              Attendees :{" "}
              {StringHelper.GetMinifiedString(itemData?.attendees, 12) || "---"}
            </PrimaryText>
          </View> */}
          <View style={styles.body}>
            <PrimaryText isSemiBold>
              Comments :{' '}
              {StringHelper.GetMinifiedString(itemData?.comments, 12) || '---'}
            </PrimaryText>
          </View>
          {itemData.reviewId == reviewNumber && (
            <PrimaryButton
              title="Edit"
              textStyles={{
                fontSize: size.md,
                fontFamily: neoFontFamily.semibold,
              }}
              buttonStyles={{...styles.cameraButton}}
              onPress={handleEditPress}
            />
          )}
        </>
      </TouchableHighlight>
    </View>
  );
};

export default PDReviewHistorySubItem;

const styles = StyleSheet.create({
  root: {
    flex: 1,

    borderRadius: 8,
    marginHorizontal: 20,
    marginVertical: 12,
  },
  header: {
    backgroundColor: colors.draft,
    //backgroundColor: '#353b48',

    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 4,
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
    backgroundColor: GlobalStyle.Colors.Accent,
    borderRadius: 8,
    width: '48%',
    alignSelf: 'center',
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1.2,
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
  cameraButton: {
    backgroundColor: GlobalStyle.Colors.Success,
    height: 40,
    borderRadius: 8,
    width: '50%',
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 4,
  },
});
