import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import Header from '../../../components/UI/Header';
import PrimaryText from '../../../components/UI/PrimaryText';
import {useLidarNcList} from './useLidarNcList';
import {colors, commonStyles} from '../../../utils/theme';
import LidarNcList_Item from '../../../components/LidarNcList_item/LidarNcList_item';

const LidarNcList = ({route, navigation}) => {
  const [
    ncDataList,
    type,
    onEditPress,
    onDeletePress,
    onAddRemarksPress,
    handleValidationOfNc,
    isDataLoading,
  ] = useLidarNcList(route, navigation);
  let mainContent = (
    <>
      <FlatList
        data={ncDataList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 24}}
        renderItem={({item, index}) => {
          return (
            <View style={styles.listItem}>
              <LidarNcList_Item
                onEditPress={onEditPress}
                onDeletePress={onDeletePress}
                onAddRemarksPress={onAddRemarksPress}
                itemData={item}
                type={type}
                handleValidationOfNc={handleValidationOfNc}
              />
            </View>
          );
        }}
      />
    </>
  );

  if (ncDataList?.length === 0 && isDataLoading == false) {
    mainContent = (
      <View style={styles.loader}>
        <PrimaryText isCenter isSemiBold>
          No Details Available.
        </PrimaryText>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.root}>
      <Header title={'Lidar Nc'} />

      {isDataLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size={80} color={colors.pri} />
        </View>
      ) : (
        <View style={styles.container}>{mainContent}</View>
      )}
    </SafeAreaView>
  );
};

export default LidarNcList;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    padding: 16,
  },
  card: {
    marginTop: 12,
    backgroundColor: colors.white,
    borderRadius: 4,
    padding: 4,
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
});
