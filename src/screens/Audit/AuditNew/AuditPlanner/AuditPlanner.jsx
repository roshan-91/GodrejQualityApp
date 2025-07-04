import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import PrimaryButton from '../../../../components/UI/PrimaryButton';
import GlobalStyle, {
  neoFontFamily,
  size,
} from '../../../../constants/GlobalStyle';
import FilterModel from '../../../../components/UI/FilterModel';

import useUpcomingAuditList from './useAuditPlanner';
import UpcomingAudit_list_Item from '../../../../components/UpcomingAudit_list_Item/UpcomingAudit_list_Item';
import PrimaryText from '../../../../components/UI/PrimaryText';
import SafeView from '../../../../components/UI/SafeView';
import Header from '../../../../components/UI/Header';
import Loader from '../../../../components/UI/Loader';
import {colors, commonStyles} from '../../../../utils/theme';
import {RouteName} from '../../../../constants/RouteName';
import {requestStoragePermission} from '../../../../utils/permissions';
import RNFetchBlob from 'react-native-blob-util';

const AuditPlanner = ({route, navigation}) => {
  const [
    auditDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    filterList,
    activityComboData,
    filterParams,
    filterData,
    handleRefresh,
    auditType,
    handleAuditType,
    typeFilterList,
  ] = useUpcomingAuditList(route, navigation);

  const [isModelOpen, setIsModelOpen] = useState(false);

  function onFilterPress(filterData) {
    setIsModelOpen(false);
    filterList(filterData);
  }
  const closeModal = () => {
    setIsModelOpen(false);
  };

  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={{...styles.loaderText, color: GlobalStyle.Colors.Error}}>
          Error : {error.toString()}
        </Text>
      </View>
    );
  }

  const renderButton = (label, type) => (
    <TouchableOpacity
      key={type}
      style={[
        styles.button,
        {
          backgroundColor: auditType === type ? colors.pri : 'transparent',
          borderColor: auditType === type ? colors.pri : colors.gray,
        },
      ]}
      onPress={() => handleAuditType(type)}>
      <PrimaryText
        isSemiBold
        size_12
        isColor={auditType === type ? colors.white : colors.black}>
        {label}
      </PrimaryText>
    </TouchableOpacity>
  );

  let mainContent = (
    <>
      <View style={styles.btnContainer}>
        {renderButton('All', 0)}
        {renderButton('Normal', 1)}
        {renderButton('Snag', 2)}
      </View>
      {typeFilterList?.length === 0 ? (
        <View style={styles.loader}>
          <PrimaryText isCenter isSizeMedium isSemiBold>
            No Details Available
          </PrimaryText>
        </View>
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          style={styles.list}
          data={typeFilterList}
          keyExtractor={auditData => auditData.OnlineId}
          contentContainerStyle={{paddingBottom: 200}}
          renderItem={({item}) => {
            return (
              <View style={styles.listItem}>
                <UpcomingAudit_list_Item
                  itemData={{item}}
                  onNextPress={() =>
                    navigation.navigate('AUDITNew', {auditData: item})
                  }
                />
              </View>
            );
          }}
        />
      )}
    </>
  );

  const handlePdf = () => {
    navigation.navigate(RouteName.PdfShow, {
      url: 'https://quality.godrejproperties.com:8092/api/ContentFiles/AuditPDF/Geometric Tolerance and Acceptance Criteria (2).pdf',
    });
  };

  const handleDownload = async item => {
    const uri =
      'https://quality.godrejproperties.com:8092/api/ContentFiles/AuditPDF/Geometric Tolerance and Acceptance Criteria (2).pdf';
    const fileName = 'Tolerance and Acceptance Criteria (2).pdf';

    const {dirs} = RNFetchBlob.fs;
    const downloadPath =
      Platform.OS === 'ios'
        ? `${dirs.DocumentDir}/${fileName}`
        : `${dirs.DownloadDir}/${fileName}`;

    try {
      const res = await RNFetchBlob.config({
        fileCache: true,
        path: downloadPath,
        addAndroidDownloads: {
          storeInDownloads: true,
          useDownloadManager: true,
          notification: true,
          title: fileName,
          description: 'Downloading file...',
          mime: 'application/pdf',
          mediaScannable: true,
          path: downloadPath,
        },
      }).fetch('GET', uri);

      Alert.alert('Success', `File downloaded to: ${res.path()}`);
    } catch (error) {
      console.error('Download error:', error);
      Alert.alert('Error', 'Failed to download PDF');
    }
  };

  return (
    <SafeView style={styles.root}>
      <Header
        title={'Audit Planner List'}
        refreshBtn={true}
        onTapRefresh={handleRefresh}
        onTapFilter={() => setIsModelOpen(true)}
      />

      <FilterModel
        isVisible={isModelOpen}
        onClosePressed={() => {
          setIsModelOpen(false);
        }}
        activityComboDataDefault={activityComboData}
        onSavePressed={onFilterPress}
        afterSelectData={filterData}
        upcomingAuditModal={true}
        closeModal={closeModal}
      />
      <View style={[styles.card, commonStyles.shadowElevation_2]}>
        <PrimaryText isSemiBold>Geometric Tolerance</PrimaryText>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 12,
          }}>
          <TouchableOpacity style={styles.btn} onPress={handleDownload}>
            <PrimaryText isWhite>Download</PrimaryText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={handlePdf}>
            <PrimaryText isWhite>View</PrimaryText>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.container}>{mainContent}</View>

      <Loader loading={isDataLoading} />
    </SafeView>
  );
};

export default AuditPlanner;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    marginBottom: 200,
  },
  list: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  listItem: {
    marginBottom: 20,
  },
  loader: {
    alignContent: 'center',
    justifyContent: 'center',
    minHeight: '100%',
    paddingBottom: 100,
  },
  buttonContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '90%',
    alignSelf: 'center',
  },
  loaderText: {
    alignContent: 'center',
    textAlign: 'center',
    fontFamily: 'open-sans',
    fontSize: 20,
    marginTop: 20,
  },
  cameraButton: {
    backgroundColor: GlobalStyle.Colors.Success,
    height: 40,
    borderRadius: 3,
    width: '80%',
    flex: 1,
  },
  card: {
    margin: 16,

    backgroundColor: colors.white,
    padding: 8,
    borderRadius: 8,
  },
  btn: {
    backgroundColor: colors.btn,
    width: 80,
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  btnContainer: {
    justifyContent: 'space-around',
    flexDirection: 'row',
  },
  button: {
    borderWidth: 1.2,
    borderRadius: 4,
    padding: 4,
    paddingHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
  },
});
