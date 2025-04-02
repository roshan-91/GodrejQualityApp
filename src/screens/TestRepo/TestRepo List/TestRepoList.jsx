import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import useTestRepoList from './useTestRepoList';
import PrimaryText from '../../../components/UI/PrimaryText';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import GlobalStyle, {neoFontFamily, size} from '../../../constants/GlobalStyle';
import Geo_Fens_Item from '../../../components/GeoFensList_item/Geo_Fens_Item';
import TestRepo_Item from '../../../components/TestRepo/TestRepo_Item';
import Header from '../../../components/UI/Header';
import SafeView from '../../../components/UI/SafeView';
import {colors} from '../../../utils/theme';
import Enums from '../../../constants/Enums';
import TestRepo_Pendging_Pmc_Item from '../../../components/TestRepo/TestRepo_pending_pmc_item';
import MultipleImageModel from '../../../components/UI/MultipleImageModel';

const TestRepoList = ({route, navigation}) => {
  const [
    testRepoList,
    isDataLoading,
    error,
    handleDelete,
    handleEdit,
    handleRefresh,
    type,
    onHistoryPress,
    handleApprove,
    handleReject,
    hanldleAttachment,
    onImageSelected,
    handleCompliance,
    handleReamrk,
  ] = useTestRepoList(route, navigation);

  let mainContent = (
    <View style={{marginTop: 20}}>
      <FlatList
        style={styles.list}
        data={testRepoList}
        keyExtractor={item => item?.Id}
        renderItem={({item, index}) => {
          return (
            <View key={`pdreview${index}`} style={styles.listItem}>
              {item.Status !== Enums.LIST_STATUS.DEFAULT ? (
                <TestRepo_Pendging_Pmc_Item
                  itemData={item}
                  handleReject={() => handleReject(item.Id)}
                  handleApprove={() => handleApprove(item.Id)}
                  onHistoryPress={() => onHistoryPress(item.OnlineDataId)}
                  hanldleAttachment={() => hanldleAttachment(item.Id)}
                  onImageSelected={onImageSelected}
                  type={type}
                  handleCompliance={() => handleCompliance(item.Id)}
                  handleReamrk={e => handleReamrk(e, item.Id)}
                />
              ) : (
                <TestRepo_Item
                  itemData={item}
                  handleDelete={() => handleDelete(item.Id)}
                  handleEdit={() => handleEdit(item)}
                />
              )}
            </View>
          );
        }}
      />
    </View>
  );

  if (
    type == Enums.TESTREPO_LIST_TYPE.PENDING_VERIFICATION_PMC ||
    type == Enums.TESTREPO_LIST_TYPE.REJECTED_CONTRACTOR ||
    type == Enums.TESTREPO_LIST_TYPE.ONLINE_HISTORY
  ) {
    mainContent = (
      <View style={{marginTop: 20}}>
        <FlatList
          style={styles.list}
          data={testRepoList}
          keyExtractor={item => item?.Id}
          renderItem={({item, index}) => {
            return (
              <View key={`pdreview${index}`} style={styles.listItem}>
                <TestRepo_Pendging_Pmc_Item
                  itemData={item}
                  handleReject={() => handleReject(item.Id)}
                  handleApprove={() => handleApprove(item.Id)}
                  onHistoryPress={() => onHistoryPress(item.OnlineDataId)}
                  hanldleAttachment={() => hanldleAttachment(item.Id)}
                  onImageSelected={onImageSelected}
                  type={type}
                  handleCompliance={() => handleCompliance(item.Id)}
                  handleReamrk={e => handleReamrk(e, item.Id)}
                />
              </View>
            );
          }}
        />
      </View>
    );
  }

  return (
    <SafeView style={styles.root}>
      <Header
        title={'Test Repository List (MIR)'}
        refreshBtn={true}
        handleRefresh={handleRefresh}
      />

      {isDataLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size={40} color={colors.pri} />
          <PrimaryText isCenter paddingTop={20} isBold>
            Loading Data...
          </PrimaryText>
        </View>
      ) : testRepoList?.length === 0 ? (
        <View style={styles.loader}>
          <PrimaryText isSemiBold isCenter>
            {'No Data Found.'}
          </PrimaryText>
        </View>
      ) : (
        <View style={styles.container}>{mainContent}</View>
      )}
    </SafeView>
  );
};

export default TestRepoList;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    paddingBottom: 20,
    marginBottom: 80,
    marginTop: 20,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  listItem: {
    marginBottom: 20,
  },
  loader: {
    alignContent: 'center',
    justifyContent: 'center',
    minHeight: '100%',
    paddingBottom: 120,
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
});
