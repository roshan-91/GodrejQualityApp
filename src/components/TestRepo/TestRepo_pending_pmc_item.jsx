import {
  StyleSheet,
  Text,
  View,
  TouchableHighlight,
  Alert,
  TouchableOpacity,
  FlatList,
  Image,
  TextInput,
} from 'react-native';

import React, {useState} from 'react';
import GlobalStyle, {neoFontFamily} from '../../constants/GlobalStyle';
import * as StringHelper from './../../utils/string.utils';
import PrimaryButton from '../UI/PrimaryButton';
import PrimaryText from '../UI/PrimaryText';
import {colors, commonStyles} from '../../utils/theme';
import TestRepoHistoryModel from './TestRepoHistory/TestRepo_history_model';
import MultipleImageModel from '../UI/MultipleImageModel';
import * as SqliteHelper from '../../utils/localStorage/sqlite.utils';
import Enums from '../../constants/Enums';
import PrimaryInput from '../UI/PrimaryInput';
import {downloadTestRepoHistory} from '../../services/TestRepoDownload.services';

const TestRepo_Pendging_Pmc_Item = ({
  itemData,
  handleReject,
  handleApprove,
  onHistoryPress,
  hanldeImage,
  hanldleAttachment,
  onImageSelected,
  type,
  handleCompliance,
  handleReamrk,
}) => {
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const [cameraModal, setCameraModal] = useState(false);
  const [isHistoryModelOpen, setIsHistoryModelOpen] = useState(false);
  const [historicalData, setHistoricalData] = useState('');

  const handleImage = (index, imageData) => {
    onImageSelected(index, imageData, itemData.Id);
  };

  const toggleVisibility = () => {
    setDetailsVisibility(currData => {
      return !currData;
    });
  };

  const getStatusInfo = status => {
    switch (status) {
      case Enums.LIST_STATUS.DEFAULT:
        return {color: colors.gray, text: 'Need Action'};
      case Enums.LIST_STATUS.DRAFT:
        return {color: colors.gray, text: 'Created'};
      case Enums.LIST_STATUS.COMPLIANCE:
        return {color: colors.blue, text: 'Compliance'};
      case Enums.LIST_STATUS.APPROVED:
        return {color: colors.green, text: 'Approved'};
      case Enums.LIST_STATUS.REJECT:
        return {color: colors.error, text: 'Rejected'};
      case Enums.LIST_STATUS.FIX:
        return {color: colors.Persimmon, text: 'Fix Required'};
      default:
        return {color: colors.btn, text: 'Unknown'};
    }
  };

  const onHistoryPresss = async () => {
    setIsHistoryModelOpen(true);
    if (itemData.OnlineDataId > 0) {
      const testRepoHistoryData = await downloadTestRepoHistory(
        itemData.OnlineDataId,
      );

      if (testRepoHistoryData.success === false) {
        Alert.alert(
          'Test Repo Historic Data',
          'Failed TO Download Test Repo Historic Details : ' +
            testRepoHistoryData.errorMessage,
        );
        return;
      }

      setHistoricalData(testRepoHistoryData.testRepoData);
    }
  };

  const statusInfo = getStatusInfo(itemData.Status);
  const statusColor = statusInfo.color;
  const statusText = statusInfo.text;

  let buttonGroup = (
    <View style={{...styles.body, borderBottomWidth: 0}}>
      <PrimaryButton
        title="Approve"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={handleApprove}
      />
      <PrimaryButton
        title="Reject"
        buttonStyles={styles.buttonDelete}
        textStyles={styles.buttonTextDelete}
        onPress={handleReject}
      />
    </View>
  );

  if (
    type == Enums.TESTREPO_LIST_TYPE.REJECTED_CONTRACTOR ||
    itemData.Status == Enums.LIST_STATUS.COMPLIANCE
  ) {
    buttonGroup = (
      <View style={{...styles.body, borderBottomWidth: 0}}>
        <PrimaryButton
          title="Compliance"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          onPress={handleCompliance}
        />
      </View>
    );
  }

  if (type == Enums.TESTREPO_LIST_TYPE.ONLINE_HISTORY) {
    buttonGroup = <></>;
  }

  return (
    <View style={[styles.root, commonStyles.shadowElevation_5]}>
      <View style={[styles.header, {borderLeftColor: statusColor}]}>
        <TouchableOpacity onPress={toggleVisibility}>
          <PrimaryText isSemiBold>{itemData.OnlineDataId}</PrimaryText>
          <PrimaryText isSemiBold paddingBottom={4}>
            {StringHelper.GetMinifiedString(itemData.ProjectName, 15)}
          </PrimaryText>
          <PrimaryText isSemiBold paddingBottom={2}>
            {StringHelper.GetMinifiedString(itemData.MaterialName, 17)}
          </PrimaryText>
          <PrimaryText size_10 isSemiBold></PrimaryText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onHistoryPresss}
          style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../assets/images/hist.png')}
            style={styles.img}
          />
        </TouchableOpacity>
      </View>
      {detailsVisibility && (
        <TouchableHighlight>
          <>
            <View style={styles.body}>
              <PrimaryText size_12>
                Material
                <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                  : {StringHelper.GetMinifiedString(itemData.MaterialName, 16)}
                </PrimaryText>
              </PrimaryText>
              <PrimaryText size_12>
                Supplier
                <PrimaryText size_12 isSemiBold isColor={colors.pri}>
                  : {StringHelper.GetMinifiedString(itemData.SupplierName, 20)}
                </PrimaryText>
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText size_12>
                Brand
                <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                  : {itemData.BrandName}
                </PrimaryText>
              </PrimaryText>
              <PrimaryText size_12>
                Status
                <PrimaryText size_12 isSemiBold isColor={colors.pri}>
                  : {statusText}
                </PrimaryText>
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText size_12>
                Material class
                <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                  : {StringHelper.GetMinifiedString(itemData.MaterialClass, 16)}
                </PrimaryText>
              </PrimaryText>
              <PrimaryText size_12>
                Grade
                <PrimaryText size_12 isSemiBold isColor={colors.pri}>
                  : {StringHelper.GetMinifiedString(itemData.Grade, 16)}
                </PrimaryText>
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText size_12>
                Quantity
                <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                  : {itemData.Quantity}
                </PrimaryText>
              </PrimaryText>
              <PrimaryText size_12>
                Test Type
                <PrimaryText size_12 isSemiBold isColor={colors.pri}>
                  :{' '}
                  {itemData.TestTypeId == 0
                    ? 'MTC'
                    : itemData.TestTypeId == 1
                    ? '3rd party test'
                    : "Other's"}
                </PrimaryText>
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText size_12>
                Procured By
                <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                  : {itemData.ProcurmentName}
                </PrimaryText>
              </PrimaryText>
              {itemData.ProcurmentName == 'Contractor' && (
                <PrimaryText size_12 isSemiBold isColor={colors.pri}>
                  {itemData.Contractor}
                </PrimaryText>
              )}
            </View>
            <View style={styles.body}>
              <PrimaryText size_12>
                Work Order
                <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                  : {itemData.WorkOrder}
                </PrimaryText>
              </PrimaryText>
            </View>
            <PrimaryText
              paddingTop={8}
              isSemiBold
              paddingLeft={8}
              size_12
              isColor={colors.btn}>
              Test's {itemData?.TestResult?.length}
            </PrimaryText>

            <FlatList
              data={itemData.TestResult}
              renderItem={({item, index}) => {
                return (
                  <View style={styles.card}>
                    <PrimaryText size_12>
                      Name -{' '}
                      <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                        {item.TestName}
                      </PrimaryText>
                    </PrimaryText>
                    <View style={styles.row}>
                      <PrimaryText size_12>
                        Value -{' '}
                        <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                          {item.TestValue}
                        </PrimaryText>
                      </PrimaryText>
                      <View style={styles.resultBtn}>
                        <PrimaryText size_10 isSemiBold>
                          Pass
                        </PrimaryText>
                      </View>
                    </View>

                    <PrimaryText size_12>
                      Remark -{' '}
                      <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                        {item.TestRemark ?? '---'}
                      </PrimaryText>
                    </PrimaryText>
                  </View>
                );
              }}
            />

            {type !== Enums.TESTREPO_LIST_TYPE.ONLINE_HISTORY && (
              <View style={styles.textCard}>
                <TouchableOpacity onPress={() => setCameraModal(true)}>
                  <PrimaryText isSemiBold isColor={colors.btn}>
                    Add Photo's
                  </PrimaryText>
                </TouchableOpacity>
                <View>
                  <TouchableOpacity onPress={hanldleAttachment}>
                    <PrimaryText isSemiBold isColor={colors.btn}>
                      Attachment
                    </PrimaryText>
                  </TouchableOpacity>
                  {itemData.Attachment && (
                    <PrimaryText
                      isSemiBold
                      isRight
                      size_10
                      isColor={colors.gray}>
                      Added
                    </PrimaryText>
                  )}
                </View>
              </View>
            )}

            <View
              style={{
                margin: 8,
                flexDirection: 'row',
                justifyContent: 'space-evenly',
                flexWrap: 'wrap',
              }}>
              {itemData.ImagePath1 ? (
                <TouchableOpacity style={styles.imgcard}>
                  <Image
                    source={{uri: itemData.ImagePath1}}
                    style={styles.bottomImg}
                  />
                </TouchableOpacity>
              ) : null}
              {itemData.ImagePath2 ? (
                <TouchableOpacity style={styles.imgcard}>
                  <Image
                    source={{uri: itemData.ImagePath2}}
                    style={styles.bottomImg}
                  />
                </TouchableOpacity>
              ) : null}
              {itemData.ImagePath3 ? (
                <TouchableOpacity style={styles.imgcard}>
                  <Image
                    source={{uri: itemData.ImagePath3}}
                    style={styles.bottomImg}
                  />
                </TouchableOpacity>
              ) : null}
            </View>

            {type !== Enums.TESTREPO_LIST_TYPE.ONLINE_HISTORY && (
              <View style={styles.remarkCard}>
                <PrimaryText isSemiBold>Remark : </PrimaryText>
                <TextInput
                  style={styles.textInput}
                  placeholder="Add Remarks"
                  placeholderTextColor={colors.gray}
                  multiline
                  onChangeText={e => handleReamrk(e)}
                  value={itemData?.Comment}
                />
              </View>
            )}

            <View style={styles.btnContainer}>{buttonGroup}</View>
          </>
        </TouchableHighlight>
      )}
      <MultipleImageModel
        isVisible={cameraModal}
        onClosePressed={() => {
          setCameraModal(false);
        }}
        defaultImages={[
          itemData.ImagePath1,
          itemData.ImagePath2,
          itemData.ImagePath3,
        ]}
        onImageSelected={handleImage}
        gallaryShow={true}
      />

      <TestRepoHistoryModel
        isVisible={isHistoryModelOpen}
        onClosePressed={() => setIsHistoryModelOpen(false)}
        HistoricData={historicalData}
      />
    </View>
  );
};

export default TestRepo_Pendging_Pmc_Item;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 4,
  },
  header: {
    paddingHorizontal: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    borderLeftColor: colors.btn,
    borderLeftWidth: 2.4,
    borderRadius: 4,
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
    borderBottomWidth: 1.2,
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

    padding: 4,

    marginVertical: 4,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: 14,
  },
  buttonDelete: {
    backgroundColor: 'transparent',
    borderRadius: 3,
    width: '48%',
    alignSelf: 'center',
    borderColor: colors.error,
    borderWidth: 1.2,
    padding: 4,
    marginVertical: 4,
  },
  buttonTextDelete: {
    color: GlobalStyle.Colors.Error,
    fontFamily: neoFontFamily.semibold,
    fontSize: 14,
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
    marginTop: 8,
    backgroundColor: '#f8f8f8',
    marginHorizontal: 8,
    padding: 4,
    borderRadius: 4,
    paddingHorizontal: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultBtn: {
    backgroundColor: colors.white,
    padding: 2,
    paddingHorizontal: 4,
    borderWidth: 0.4,
    borderRadius: 4,
  },
  img: {
    width: 20,
    height: 20,
    objectFit: 'contain',
    marginBottom: 4,
  },
  textCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 8,
  },
  bottomImg: {
    height: 80,
    objectFit: 'cover',
  },
  imgcard: {
    borderWidth: 1.2,
    borderColor: colors.btn,
    width: 82,
    borderRadius: 4,
  },
  remarkCard: {
    flex: 1,
    flexDirection: 'row',
    // alignItems: 'center',
    marginVertical: 8,
  },
  textInput: {
    borderWidth: 1.2,

    borderRadius: 4,
    flex: 1,
    color: colors.black,

    fontSize: 14,
    paddingLeft: 8,
    paddingVertical: 0,
    borderColor: colors.gray,
  },
});
