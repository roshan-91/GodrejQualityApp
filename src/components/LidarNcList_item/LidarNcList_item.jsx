import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableHighlight,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import GlobalStyle, {neoFontFamily} from './../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import Enums from './../../constants/Enums';
import * as DateTimeHelper from './../../utils/datetime.utils';
import * as StringHelper from './../../utils/string.utils';
import PrimaryText from '../UI/PrimaryText';
import {colors, commonStyles, fullWidth} from '../../utils/theme';
import ImageViewer from '../UI/ImageViewer';
import PrimaryInput from '../UI/PrimaryInput';
import ImageZoomModel from '../UI/Modals/ImageZoomModal';
import Environment from '../../constants/Environment';
import {pdfDownloadFunction} from '../../utils/pdf_download';

export default function LidarNcList_Item({
  itemData,
  onEditPress,
  onDeletePress,
  onAddRemarksPress,
  type,
  handleValidationOfNc,
}) {
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const [imgZoomModal, setImgZoomModal] = useState(false);
  const [modalData, setModalData] = useState('');
  const toggleVisibility = () => {
    setDetailsVisibility(currData => {
      return !currData;
    });
  };

  let recordStatus = 'Pending';
  let headerBorderColor = colors.pending;
  if (
    itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.OFFLINE_ENTRY ||
    itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.ONLINE_HISTORY
  ) {
    headerBorderColor = GlobalStyle.Colors.Success;
  }
  if (itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.ONLINE_HISTORY) {
    recordStatus = 'ADDED';
    /*
        
        ADDED: 1,  
        REJECTED: 2,
        APPROVED: 3,
        COMPLIANCE: 4,
        RE_REJECTED: 5,    
        */
    if (itemData.status === 2) {
      recordStatus = 'REJECTED';
    }
    if (itemData.status === 3) {
      recordStatus = 'APPROVED';
    }
    if (itemData.status === 4) {
      recordStatus = 'COMPLIANCE';
    }
    if (itemData.status === 5) {
      recordStatus = 'RE_REJECTED';
    }
  }
  if (
    itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.DOWNLOADED_CONTRACTOR &&
    itemData.RootCause.length > 0
  ) {
    recordStatus = 'Review Pending';
    headerBorderColor = colors.approved;
  }
  if (itemData.ENTRY_TYPE === Enums.NC_ENTRY_TYPE.DOWNLOADED_PMC) {
    recordStatus = 'Review Pending';
    if (itemData.FinalStatus != -1) {
      if (itemData.FinalStatus === 0) {
        recordStatus = 'NC Rejected';
        headerBorderColor = colors.rejected;
      }
      if (itemData.FinalStatus === 1) {
        recordStatus = 'NC Approved';
        headerBorderColor = colors.approved;
      }
    }
  }

  let buttonGroup = (
    <View style={{...styles.body, borderBottomWidth: 0}}>
      <PrimaryButton
        title="Not Valid Nc"
        buttonStyles={styles.buttonDelete}
        textStyles={styles.buttonTextDelete}
        onPress={() => handleValidationOfNc(itemData, 0)}
      />
      <PrimaryButton
        title="Valid Nc"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={() => handleValidationOfNc(itemData, 1)}
      />
    </View>
  );

  if (type === Enums.LIDAR_NC_LIST_TYPE.PENDING_CONTRACTOR) {
    buttonGroup = (
      <View
        style={{
          ...styles.body,
          borderBottomWidth: 0,
          justifyContent: 'center',
        }}>
        <PrimaryButton
          title="Compliance"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          // it work same as validation of nc
          onPress={() => handleValidationOfNc(itemData, 1)}
        />
      </View>
    );
  }

  if (type === Enums.NC_LIST_TYPE.ONLINE_HISTORY) {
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
          onPress={() => onEditPress(itemData)}
        />
      </View>
    );
  }

  if (type === Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC) {
    buttonGroup = (
      <View
        style={{
          ...styles.body,
          borderBottomWidth: 0,
          justifyContent: 'center',
        }}>
        <PrimaryButton
          title="Verify Fixed Nc"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          // it work same as validation of nc
          onPress={() => handleValidationOfNc(itemData, 1)}
        />
      </View>
    );
  }

  if (type === Enums.NC_LIST_TYPE.QA_APPROVAL_PENDING) {
    buttonGroup = (
      <>
        <View
          style={{
            ...styles.body,
            borderBottomWidth: 0,
            justifyContent: 'center',
          }}>
          <PrimaryButton
            title="Approve Fixed NC"
            buttonStyles={{...styles.button, width: '60%'}}
            textStyles={{...styles.buttonText}}
            onPress={() => onEditPress(itemData)}
          />
        </View>
      </>
    );
  }

  if (type === Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR) {
    buttonGroup = (
      <>
        <View
          style={{
            ...styles.body,
            borderBottomWidth: 0,
            justifyContent: 'center',
          }}>
          <PrimaryButton
            title="Fix It"
            buttonStyles={{...styles.button, width: '60%'}}
            textStyles={{...styles.buttonText}}
            // it work same as validation of nc
            onPress={() => handleValidationOfNc(itemData, 1)}
          />
        </View>
      </>
    );
  }

  let moduleType = '';
  if (+itemData?.Category == 1) {
    moduleType = 'PM Q-Hour';
  }
  if (+itemData?.Category == 2) {
    moduleType = 'CH/ROH Q-Hour';
  }
  if (+itemData?.Category == 3) {
    moduleType = 'OH Q-Hour';
  }
  if (+itemData?.Category == 4) {
    moduleType = 'Architect Q-Hour';
  }
  if (+itemData?.Category == 5) {
    moduleType = 'CC Q-Hour';
  }
  if (+itemData?.Category == 6) {
    moduleType = 'PD Q-Hour';
  }
  if (+itemData?.Category == 7) {
    moduleType = 'RH Q-Hour';
  }
  if (+itemData?.Category == 8) {
    moduleType = 'ZCEO Q-Hour';
  }
  if (+itemData?.Category == 9) {
    moduleType = 'Audit Q-Hour';
  }
  if (+itemData?.Category == 10) {
    moduleType = 'Snag A. Q-Hour';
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
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View>
              <PrimaryText isSemiBold isSizeMedium paddingBottom={4}>
                {itemData.projectName}
              </PrimaryText>
              <PrimaryText paddingBottom={4}>
                {StringHelper.GetMinifiedString(itemData.sectionName, 18)}
              </PrimaryText>
            </View>
            <PrimaryText isSemiBold> {moduleType}</PrimaryText>
          </View>

          <View style={{flexDirection: 'row'}}>
            <PrimaryText isSemiBold isSizeMedium paddingBottom={4}>
              {itemData.liderNcId}
            </PrimaryText>
            <PrimaryText isSemiBold paddingBottom={4}>
              {'| '}
              {DateTimeHelper.ConvertToUserFormat(itemData.insertedOn)}
            </PrimaryText>
          </View>
        </View>
      </TouchableHighlight>
      {detailsVisibility && (
        <TouchableHighlight
          style={{backgroundColor: colors.white, paddingHorizontal: 4}}>
          <>
            <View style={styles.body}>
              <PrimaryText isSemiBold>Phase : {itemData.phaseName}</PrimaryText>
              <PrimaryText isSemiBold>Tower : {itemData.towerName}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>Flat: {itemData.flatName}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Location: {itemData.location}
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>Status: {recordStatus}</PrimaryText>
            </View>
            <View style={{...styles.body}}>
              <PrimaryText isSemiBold>
                Nc Name : {itemData.sectionName}
              </PrimaryText>
            </View>
            <View style={{...styles.body}}>
              <PrimaryText isSemiBold>
                Nc Number : {itemData.defectMeasuredCount}
              </PrimaryText>
            </View>
            <View style={{...styles.body}}>
              <PrimaryText isSemiBold>
                Nc Out Of Tolerance : {itemData.defectToleranceCount}
              </PrimaryText>
            </View>
            {Enums.LIDAR_NC_LIST_TYPE.LIDAR_VERIFICATION == type && (
              <View>
                {itemData.liderAttachemnts.map((item, index) => {
                  const filePath = item.attachmentFilePath;
                  const isPDF = filePath.toLowerCase().endsWith('.pdf');
                  const fileUrl = `${Environment.Backend_URL_IMAGE}${filePath}`;

                  return (
                    <View key={index} style={{marginVertical: 10}}>
                      {isPDF ? (
                        <TouchableOpacity
                          onPress={() =>
                            // univercel function
                            pdfDownloadFunction(item.attachmentFilePath)
                          }>
                          <Text
                            style={{
                              color: 'blue',
                              textDecorationLine: 'underline',
                            }}>
                            📄 {item?.attachmentFilePath?.split('/').pop()}
                          </Text>
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity
                          style={[
                            {
                              borderRadius: 4,
                              alignItems: 'center',
                            },
                          ]}
                          key={index}
                          onPress={() => {
                            setModalData(fileUrl);
                            setImgZoomModal(true);
                          }}>
                          <ImageViewer
                            imagePath={filePath}
                            style={styles.image}
                          />
                        </TouchableOpacity>
                      )}
                    </View>
                  );
                })}
              </View>
            )}

            {type === Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR && (
              <View style={styles.body}>
                <PrimaryText isSemiBold isDanger>
                  Reason: {itemData.rejectReason}
                </PrimaryText>
              </View>
            )}
            {buttonGroup}
          </>
        </TouchableHighlight>
      )}
      <ImageZoomModel
        isVisible={imgZoomModal}
        setIsVisible={() => setImgZoomModal(false)}
        itemData={modalData}
      />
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
  card: {},
  radio: {
    height: 12,
    width: 12,
    borderWidth: 0.2,
    position: 'absolute',
    top: 0,
    right: 0,
    borderRadius: 18,
  },

  imageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginVertical: 12,
  },
  centeredRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  image: {
    width: fullWidth * 0.4,
    height: 120,
    borderRadius: 8,
    resizeMode: 'cover',
  },
});
