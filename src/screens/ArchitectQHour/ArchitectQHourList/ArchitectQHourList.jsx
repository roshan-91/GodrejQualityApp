import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from 'react-native';
import useArchitectQHourList from './useArchitectQHourList';
import GlobalStyle, {neoFontFamily, size} from '../../../constants/GlobalStyle';
import AuditList_Item from '../../../components/AuditList_Item/AuditList_Item';
import {useEffect, useState} from 'react';
import FilterModel from '../../../components/UI/FilterModel';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import PrimaryText from '../../../components/UI/PrimaryText';
import ArchitectList_Item from '../../../components/ArchitectList_item/AuditList_Item';
import Loader from '../../../components/UI/Loader';
import Header from '../../../components/UI/Header';
import SafeView from '../../../components/UI/SafeView';
import {colors} from '../../../utils/theme';

export default function ArchitectQHourList({route, navigation}) {
  const [
    pmcheckDataList,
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
  ] = useArchitectQHourList(route, navigation);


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

  let mainContent = (
    <>
      <FlatList
        style={styles.list}
        data={pmcheckDataList}
        keyExtractor={pmcheckData => pmcheckData.Id}
        renderItem={({item}) => (
          <View style={styles.listItem}>
            <ArchitectList_Item
              onEditPress={onEditPress}
              onDeletePress={onDeletePress}
              itemData={{item}}
              type={listType}
            />
          </View>
        )}
      />
    </>
  );

  if (pmcheckDataList.length === 0 && isDataLoading == false) {
    mainContent = (
      <View style={styles.loader}>
        <Text style={styles.loaderText}>No Details Available.</Text>
      </View>
    );
  }

  return (
    <SafeView style={styles.root}>
      <Header
        title={'Design List'}
        refreshBtn={true}
        onTapFilter={() => setIsModelOpen(true)}
        onTapRefresh={handleRefresh}
      />

      <FilterModel
        isVisible={isModelOpen}
        onClosePressed={() => {
          setIsModelOpen(false);
        }}
        onSavePressed={onFilterPress}
        afterSelectData={filterData}
        activityComboDataDefault={activityComboData}
        closeModal={closeModal}
      />

{isDataLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size={80} color={colors.pri} />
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
});
