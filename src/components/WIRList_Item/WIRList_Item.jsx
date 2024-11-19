import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableHighlight,
  TouchableOpacity,
} from 'react-native';
import GlobalStyle, {neoFontFamily} from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import Enums from '../../constants/Enums';
import * as StringHelper from './../../utils/string.utils';
import PrimaryText from '../UI/PrimaryText';
import {colors, commonStyles} from '../../utils/theme';

export default function Demo({itemData, onEditPress, onDeletePress, type}) {
  itemData = itemData.item;
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility(currData => {
      return !currData;
    });
  };

  let recordStatus = 'Pending';
  let headerBorderColor = colors.draft;
  if (
    itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.OFFLINE_ENTRY ||
    itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.ONLINE_HISTORY
  ) {
    headerBorderColor = colors.approved;
  }
  if (itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.ONLINE_HISTORY) {
    recordStatus = 'ADDED';
    /*        
        ADDED: 1,
        APPROVED: 2,
        REJECTED: 3,
        */
    if (itemData.ONLINE_STATUS === 2) {
      recordStatus = 'APPROVED';
    }
    if (itemData.ONLINE_STATUS === 3) {
      recordStatus = 'REJECTED';
    }
  }
  if (
    itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC &&
    itemData.IsRejected === 0
  ) {
    recordStatus = 'Approved';
    headerBorderColor = colors.approved;
  }
  if (
    itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.DOWNLOADED_SQH &&
    itemData.IsRejected === -2
  ) {
    recordStatus = 'Ignore';
    headerBorderColor = '#ffe3c0';
  }
  if (
    itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC &&
    itemData.IsRejected === 1
  ) {
    recordStatus = 'Rejected';
    headerBorderColor = colors.rejected;
  }

  if (
    itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR &&
    itemData.RejectionSolved === 1
  ) {
    recordStatus = 'Re-Fixed';
    headerBorderColor = colors.approved;
  }

  if (itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.QA_APPROVAL_PENDING) {
    recordStatus = 'Review Pending';
    if (itemData.IsQAApproved != -1) {
      if (itemData.IsQAApproved === 0) {
        recordStatus = 'WIR Rejected';
        headerBorderColor = colors.rejected;
      }
      if (itemData.IsQAApproved === 1) {
        recordStatus = 'WIR Approved';
        headerBorderColor = colors.approved;
      }
    }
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

  if (
    type === Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC ||
    type === Enums.WIR_LIST_TYPE.REJECTED_CONTRACTOR
  ) {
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

  if (type === Enums.WIR_LIST_TYPE.ONLINE_HISTORY) {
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

  if (type === Enums.WIR_LIST_TYPE.QA_APPROVAL_PENDING) {
    buttonGroup = (
      <>
        <View
          style={{
            ...styles.body,
            borderBottomWidth: 0,
            justifyContent: 'center',
          }}>
          <PrimaryButton
            title="Approve Fixed WIR"
            buttonStyles={{...styles.button, width: '80%'}}
            textStyles={{...styles.buttonText}}
            onPress={onEditPress.bind(this, itemData)}
          />
        </View>
      </>
    );
  }

  return (
    <View style={styles.root}>
      <TouchableOpacity
        style={[
          commonStyles.shadowElevation_2,
          {...styles.header, backgroundColor: headerBorderColor},
        ]}
        onPress={toggleVisibility}>
        <View style={styles.card}>
          <View>
            <View>
              <PrimaryText isBold isSizeMedium paddingBottom={4}>
                {itemData.ProjectName}
              </PrimaryText>

              <PrimaryText isSemiBold paddingBottom={4}>
                {StringHelper.GetMinifiedString(itemData.ActivityName, 32)}
              </PrimaryText>
            </View>
            <View style={{flexDirection: 'row'}}>
              <PrimaryText isSizeMedium paddingBottom={4}>
                {itemData.OnlineDataId ? itemData.OnlineDataId : itemData.Id}
              </PrimaryText>
              <PrimaryText paddingBottom={4}>
                | {itemData.EntryDate}
              </PrimaryText>
            </View>
          </View>
        </View>
      </TouchableOpacity>
      {detailsVisibility && (
        <TouchableHighlight
          style={{backgroundColor: colors.white, paddingHorizontal: 4}}>
          <>
            <View style={styles.body}>
              <PrimaryText numberOfLines={1}>
                Phase :{' '}
                <PrimaryText isSemiBold>
                  {StringHelper.GetMinifiedString(itemData.PhaseName, 12)}
                </PrimaryText>
              </PrimaryText>

              <PrimaryText>
                Tower :{' '}
                <PrimaryText isSemiBold>
                  {StringHelper.GetMinifiedString(itemData.TowerName, 12)}
                </PrimaryText>
              </PrimaryText>
            </View>
            <View style={styles.body}>
              {/* <Text style={styles.bodyText}>Close: {itemData.ClosureDate}</Text> */}
              <PrimaryText>
                Flat:{' '}
                <PrimaryText isSemiBold>
                  {StringHelper.GetMinifiedString(itemData.FlatNo, 14)}
                </PrimaryText>
              </PrimaryText>
              <PrimaryText>
                Status:{' '}
                <PrimaryText isSemiBold>
                  {StringHelper.GetMinifiedString(recordStatus, 14)}
                </PrimaryText>
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText>
                Location:{' '}
                <PrimaryText isSemiBold>{itemData.MasterLocation}</PrimaryText>
              </PrimaryText>
            </View>
            <View style={{...styles.body}}>
              <PrimaryText>
                Contractor :
                <PrimaryText isSemiBold> {itemData.ContractorName}</PrimaryText>
              </PrimaryText>
            </View>
            <View style={{...styles.body}}>
              <PrimaryText>
                Activity :{' '}
                <PrimaryText isSemiBold>{itemData.ActivityName}</PrimaryText>
              </PrimaryText>
            </View>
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
    flexDirection: 'row',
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
