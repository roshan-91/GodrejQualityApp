import React, {useState} from 'react';
import {StyleSheet, Text, View, TouchableHighlight} from 'react-native';
import GlobalStyle, {neoFontFamily} from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import Enums from '../../constants/Enums';
import * as StringHelper from './../../utils/string.utils';
import PrimaryText from '../UI/PrimaryText';
import {colors, commonStyles} from '../../utils/theme';

export default function AuditList_Item({
  itemData,
  onEditPress,
  onDeletePress,
  onNextPress,
  type,
  planItem,
}) {
  itemData = itemData.item;

  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility(currData => {
      return !currData;
    });
  };

  let recordStatus = 'Pending';
  let headerBorderColor = colors.draft;
  if (itemData.ENTRY_TYPE === Enums.AUDIT_ENTRY_TYPE.OFFLINE_ENTRY) {
    headerBorderColor = colors.draft;
  }
  if (
    itemData.ENTRY_TYPE === Enums.AUDIT_ENTRY_TYPE.DOWNLOADED_PMC &&
    itemData.IsRejected === 0
  ) {
    recordStatus = 'Approved';
    headerBorderColor = colors.approved;
  }
  if (
    itemData.ENTRY_TYPE === Enums.AUDIT_ENTRY_TYPE.DOWNLOADED_PMC &&
    itemData.IsRejected === 1
  ) {
    recordStatus = 'Rejected';
    headerBorderColor = colors.rejected;
  }

  if (
    itemData.ENTRY_TYPE === Enums.AUDIT_ENTRY_TYPE.REJECTED_CONTRACTOR &&
    itemData.ReFixed === 1
  ) {
    recordStatus = 'Re-Fixed';
    headerBorderColor = colors.approved;
  }

  if (
    itemData.ENTRY_TYPE === Enums.AUDIT_ENTRY_TYPE.DOWNLOADED_CONTRACTOR &&
    itemData.ReFixed === 1
  ) {
    recordStatus = 'Fixed';
    headerBorderColor = colors.approved;
  }

  let buttonGroup = (
    <View style={{...styles.body, borderBottomWidth: 0}}>
      <PrimaryButton
        title="Delete"
        buttonStyles={styles.buttonDelete}
        textStyles={styles.buttonTextDelete}
        onPress={onDeletePress.bind(this, itemData)}
      />
      <PrimaryButton
        title="Edit"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={onEditPress.bind(this, itemData)}
      />
    </View>
  );
  if (type === Enums.AUDIT_LIST_TYPE.UPCOMING_AUDIT) {
    buttonGroup = (
      <View
        style={{
          ...styles.body,
          borderBottomWidth: 0,
          justifyContent: 'center',
        }}>
        <PrimaryButton
          title="Next"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          onPress={onNextPress.bind(this, itemData)}
        />
      </View>
    );
  }

  if (type === Enums.AUDIT_LIST_TYPE.PENDING_VERIFICATION_PMC) {
    buttonGroup = (
      <View
        style={{
          ...styles.body,
          borderBottomWidth: 0,
          justifyContent: 'center',
        }}>
        <PrimaryButton
          title="Inspection"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          onPress={onEditPress.bind(this, itemData)}
        />
      </View>
    );
  }

  if (
    type === Enums.AUDIT_LIST_TYPE.DOWNLOADED_CONTRACTOR ||
    type === Enums.AUDIT_LIST_TYPE.REJECTED_CONTRACTOR
  ) {
    buttonGroup = (
      <View
        style={{
          ...styles.body,
          borderBottomWidth: 0,
          justifyContent: 'center',
        }}>
        <PrimaryButton
          title="Fix It"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          onPress={onEditPress.bind(this, itemData)}
        />
      </View>
    );
  }

  if (type === Enums.AUDIT_LIST_TYPE.ONLINE_HISTORY) {
    buttonGroup = (
      <View
        style={{
          ...styles.body,
          borderBottomWidth: 0,
          justifyContent: 'center',
        }}>
        <PrimaryButton
          title="View Details"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          onPress={onEditPress.bind(this, itemData)}
        />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <TouchableHighlight
        style={[
          commonStyles.shadowElevation_2,
          {...styles.header, borderLeftColor: headerBorderColor},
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
            <PrimaryText isSemiBold isSizeMedium paddingBottom={4}>
              {itemData.ProjectName}
            </PrimaryText>

            {planItem ? (
              <PrimaryText isSemiBold paddingBottom={4}>
                Audit Id : {itemData.OnlineDataId}
              </PrimaryText>
            ) : (
              <PrimaryText isSemiBold>
                {StringHelper.GetMinifiedString(itemData.ActivityName, 18)}
              </PrimaryText>
            )}
          </View>
          <View style={{flexDirection: 'row'}}>
            {planItem ? (
              <PrimaryText isSemiBold isSizeMedium paddingBottom={4}>
                Planner Id :{itemData.PlannerId}
              </PrimaryText>
            ) : (
              <PrimaryText isSemiBold isSizeMedium paddingBottom={4}>
                ID :{' '}
                {itemData.OnlineDataId ? itemData.OnlineDataId : itemData.Id}
              </PrimaryText>
            )}
            <PrimaryText isSemiBold paddingBottom={4}>
              {'  |  '}
              {itemData.EntryDate}
            </PrimaryText>
          </View>
        </View>
      </TouchableHighlight>
      {detailsVisibility && (
        <TouchableHighlight style={{backgroundColor: colors.white}}>
          <>
            <View style={styles.body}>
              <PrimaryText>
                Phase :{' '}
                <PrimaryText isSemiBold>
                  {' '}
                  {StringHelper.GetMinifiedString(itemData.PhaseName, 12)}{' '}
                </PrimaryText>
              </PrimaryText>

              <PrimaryText>
                Tower :
                <PrimaryText isSemiBold>
                  {' '}
                  {StringHelper.GetMinifiedString(itemData.TowerName, 12)}{' '}
                </PrimaryText>
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText>
                Flat:{' '}
                <PrimaryText isSemiBold>
                  {' '}
                  {StringHelper.GetMinifiedString(itemData.FlatNo, 14)}{' '}
                </PrimaryText>
              </PrimaryText>
              <PrimaryText>
                Status:{' '}
                <PrimaryText isSemiBold>
                  {' '}
                  {StringHelper.GetMinifiedString(recordStatus, 14)}{' '}
                </PrimaryText>
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Location: {itemData.MasterLocation}
              </PrimaryText>
            </View>
            <View style={{...styles.body}}>
              <PrimaryText isSemiBold>
                Contractor : {itemData.ContractorName}
              </PrimaryText>
            </View>
            <View style={{...styles.body}}>
              <PrimaryText isSemiBold>
                Activity : {itemData.ActivityName}
              </PrimaryText>
            </View>
            {type === Enums.AUDIT_LIST_TYPE.REJECTED_CONTRACTOR && (
              <View style={styles.body}>
                <Text
                  style={{
                    ...styles.bodyTextBold,
                    color: GlobalStyle.Colors.Error,
                  }}>
                  Reason: {itemData.RejectionReason}
                </Text>
              </View>
            )}
            {buttonGroup}
          </>
        </TouchableHighlight>
      )}
    </View>
  );
}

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
    // flexDirection: 'row',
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
