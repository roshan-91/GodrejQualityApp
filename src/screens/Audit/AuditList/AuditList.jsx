import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from 'react-native';
import useAuditList from './useAuditList';
import GlobalStyle, {neoFontFamily, size} from '../../../constants/GlobalStyle';
import AuditList_Item from '../../../components/AuditList_Item/AuditList_Item';
import PrimaryButton from './../../../components/UI/PrimaryButton';
import FilterModel from './../../../components/UI/FilterModel';
import {useEffect, useState} from 'react';
import PrimaryText from '../../../components/UI/PrimaryText';
import Header from '../../../components/UI/Header';
import SafeView from '../../../components/UI/SafeView';
import Loader from '../../../components/UI/Loader';
import {colors, commonStyles} from '../../../utils/theme';
import Enums from '../../../constants/Enums';
import {RouteName} from '../../../constants/RouteName';

export default function AuditList({route, navigation}) {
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
    handleUploadAudit,
  ] = useAuditList(route, navigation);

  const [isModelOpen, setIsModelOpen] = useState(false);

  const closeModal = () => {
    setIsModelOpen(false);
  };

  function onFilterPress(filterData) {
    setIsModelOpen(false);
    filterList(filterData);
  }

  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={{...styles.loaderText, color: GlobalStyle.Colors.Error}}>
          Error : {error.toString()}
        </Text>
      </View>
    );
  }

  let mainContent = (
    <>
      {listType == Enums.AUDIT_LIST_TYPE.OFFLINE_ENTRY && (
        <View style={styles.btnCard}>
          <PrimaryButton
            textStyles={styles.btnText}
            title="Upload"
            transparent={true}
            buttonStyles={styles.btn}
            onPress={handleUploadAudit}
          />
          <PrimaryButton
            textStyles={styles.btnText}
            textColor={colors.black}
            buttonStyles={styles.btn}
            title="Draft Checklist"
            onPress={() => navigation.navigate(RouteName.AuditDraftCheckList)}
          />
        </View>
      )}
      <FlatList
        style={styles.list}
        data={auditDataList}
        keyExtractor={auditData => auditData.Id}
        renderItem={({item}) => {
          return (
            <View style={styles.listItem}>
              <AuditList_Item
                onEditPress={onEditPress}
                onDeletePress={onDeletePress}
                itemData={{item}}
                type={listType}
                planItem={true}
              />
            </View>
          );
        }}
      />
    </>
  );

  if (auditDataList.length === 0 && isDataLoading == false) {
    mainContent = (
      <>
        {listType == Enums.AUDIT_LIST_TYPE.OFFLINE_ENTRY && (
          <View style={styles.btnCard}>
            <PrimaryButton
              textStyles={styles.btnText}
              title="Upload"
              transparent={true}
              buttonStyles={styles.btn}
              onPress={handleUploadAudit}
            />
            <PrimaryButton
              textStyles={styles.btnText}
              textColor={colors.black}
              buttonStyles={styles.btn}
              title="Draft Checklist"
              onPress={() => navigation.navigate(RouteName.AuditDraftCheckList)}
            />
          </View>
        )}
        <View style={styles.loader}>
          <PrimaryText style={styles.loaderText}>
            No Details Available.
          </PrimaryText>
        </View>
      </>
    );
  }

  return (
    <SafeView style={styles.root}>
      <Header
        title={'Audit List'}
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
        closeModal={closeModal}
      />

      {isDataLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size={24} color={colors.pri} />
          <PrimaryText isCenter isSemiBold paddingTop={20}>
            Your data is loading please wait...
          </PrimaryText>
        </View>
      ) : (
        <View style={styles.container}>{mainContent}</View>
      )}
    </SafeView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    paddingBottom: 20,
    marginBottom: 80,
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
    color: colors.black,
  },
  cameraButton: {
    backgroundColor: GlobalStyle.Colors.Success,
    height: 40,
    borderRadius: 3,
    width: '80%',
    flex: 1,
  },
  btn: {
    margin: 16,
    width: '40%',
    alignSelf: 'flex-end',
    backgroundColor: colors.transparent,
    borderWidth: 1.2,
    borderColor: colors.pri,
    paddingHorizontal: 16,
  },
  btnText: {
    fontSize: 14,
  },
  btnCard: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
});
