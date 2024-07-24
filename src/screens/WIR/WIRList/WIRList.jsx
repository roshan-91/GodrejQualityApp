import {View, StyleSheet, FlatList, Text, ActivityIndicator} from 'react-native';
import useWIRList from './useWIRList';
import WIRList_Item from './../../../components/WIRList_Item/WIRList_Item';
import FilterModel from './../../../components/UI/FilterModel';
import {useEffect, useState} from 'react';
import Header from '../../../components/UI/Header';
import SafeView from '../../../components/UI/SafeView';
import Loader from '../../../components/UI/Loader';
import GlobalStyle from '../../../constants/GlobalStyle';
import { colors } from '../../../utils/theme';

export default function WIRList({route, navigation}) {
  const [
    wirDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    filterList,
    filterParams,
    filterData,
    handleRefresh,
    title,
  ] = useWIRList(route, navigation);
  const [isModelOpen, setIsModelOpen] = useState(false);
  console.log(wirDataList[0])
 


  function onFilterPress(filterData) {
    filterList(filterData);
    setIsModelOpen(false);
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
        data={wirDataList}
        keyExtractor={wirData => wirData.Id}
        renderItem={({item}) => (
          <View style={styles.listItem}>
            <WIRList_Item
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

  if (wirDataList.length === 0 && isDataLoading == false) {
    mainContent = (
      <View style={styles.loader}>
        <Text style={styles.loaderText}>No Details Available.</Text>
      </View>
    );
  }

  return (
    <SafeView style={styles.root}>
      <Header
        title={title}
        refreshBtn={true}
        onTapRefresh={handleRefresh}
        onTapFilter={() => setIsModelOpen(true)}
      />

      <FilterModel
        isVisible={isModelOpen}
        onClosePressed={() => {
          setIsModelOpen(false);
        }}
        onSavePressed={onFilterPress}
        afterSelectData={filterData}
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
  },
  cameraButton: {
    backgroundColor: GlobalStyle.Colors.Success,
    height: 40,
    borderRadius: 3,
    width: '80%',
    flex: 1,
  },
});
