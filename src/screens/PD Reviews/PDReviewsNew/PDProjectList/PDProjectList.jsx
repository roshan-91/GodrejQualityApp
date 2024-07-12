import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import usePDProjectList from './usePDProjectList';
import GlobalStyle, {
  neoFontFamily,
  size,
} from '../../../../constants/GlobalStyle';
import PrimaryButton from '../../../../components/UI/PrimaryButton';
import PrimaryText from '../../../../components/UI/PrimaryText';
import PDReview_Item from '../../../../components/PDReview/PDReview_Item';
import PDReviewHistoryItem from '../../../../components/PDReview/PDReviewHistory_item';
import PDReviewProjectList_Item from '../../../../components/PDReview/PDReviewProjectList_Item';
import SafeView from '../../../../components/UI/SafeView';
import Header from '../../../../components/UI/Header';
import Loader from '../../../../components/UI/Loader';

const PDProjectList = ({route, navigation}) => {
  const [
    pdReviewListData,
    isDataLoading,
    error,
    handleRefresh,
    handleAddPDReview,
  ] = usePDProjectList(route, navigation);
  const [loaderModal , setLoaderModal ] = useState(false)
  useEffect(()=>{
    setLoaderModal(isDataLoading)    
  
  }, [isDataLoading])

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
    <View style={{marginTop: 20}}>
      <FlatList
        style={styles.list}
        data={pdReviewListData}
        keyExtractor={item => item?.projectId}
        renderItem={({item, index}) => {
          return (
            <View key={`pdreview${index}`} style={styles.listItem}>
              <PDReviewProjectList_Item
                itemData={{item}}
                handleAddPDReview={() => handleAddPDReview(item)}
              />
            </View>
          );
        }}
      />
    </View>
  );

  return (
    <SafeView style={styles.root}>
      <Header
        title={'Project List'}
        refreshBtn={true}
        onTapRefresh={() => handleRefresh()}
      />

      {pdReviewListData?.length === 0 ? (
        <View style={styles.loader}>
          <PrimaryText isSemiBold isCenter>
            No data found
          </PrimaryText>
        </View>
      ) : (
        <View style={styles.container}>{mainContent}</View>
      )}

      <Loader loading={loaderModal} />
    </SafeView>
  );
};

export default PDProjectList;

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
