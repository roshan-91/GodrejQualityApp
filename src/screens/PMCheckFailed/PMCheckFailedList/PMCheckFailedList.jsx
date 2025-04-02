import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  TextInput,
} from 'react-native';

import NCList_Item from '../../../components/NCList_Item/NCList_Item';
import usePMCheckFailedList from './usePMCheckFailedList';
import GlobalStyle, {neoFontFamily, size} from '../../../constants/GlobalStyle';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import FilterModel from '../../../components/UI/FilterModel';
import {useEffect, useState} from 'react';
import PrimaryText from '../../../components/UI/PrimaryText';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import Loader from '../../../components/UI/Loader';
import {colors, commonStyles} from '../../../utils/theme';

export default function PMCheckFailedList({route, navigation}) {
  const [
    ncDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    onAddRemarksPress,
    filterList,
    activityComboData,
    filterParams,
    filterData,
    handleRefresh,
    qHourList,
    setQHourList,

    toggleSelection,
    handleFilterAndSearch,
  ] = usePMCheckFailedList(route, navigation);

  const [isModelOpen, setIsModelOpen] = useState(false);

  function onFilterPress(filterData) {
    setIsModelOpen(false);
    filterList(filterData);
  }
  const closeModal = () => {
    setIsModelOpen(false);
  };
  console.log('--------', ncDataList);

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
      {ncDataList.length == 0 ? (
        <View style={styles.loader}>
          <Text style={styles.loaderText}>No Details Available.</Text>
        </View>
      ) : (
        <View>
          <PrimaryText
            isRight
            isSemiBold
            isColor={colors.pri}
            paddingRight={20}
            paddingTop={12}>
            Total : {ncDataList.length.toString()}
          </PrimaryText>
          <FlatList
            style={styles.list}
            data={ncDataList}
            keyExtractor={ncData => ncData.Id}
            renderItem={({item}) => (
              <View style={styles.listItem}>
                <NCList_Item
                  onEditPress={onEditPress}
                  onDeletePress={onDeletePress}
                  onAddRemarksPress={onAddRemarksPress}
                  itemData={{item}}
                  type={listType}
                />
              </View>
            )}
          />
        </View>
      )}
    </>
  );

  return (
    <SafeView style={styles.root}>
      <Header
        title={'Q Hour List'}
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
        activityComboDataDefault={activityComboData}
        afterSelectData={filterData}
        closeModal={closeModal}
      />
      <View style={styles.card}>
        {qHourList.map(item => (
          <TouchableOpacity
            onPress={() => toggleSelection(item.id)}
            key={item.id}
            style={[
              styles.filterBtn,
              {
                backgroundColor: item.isSelected ? '#00ADB5' : colors.white,
                borderColor: item.isSelected ? '#00ADB5' : colors.grayDark,
              },
              commonStyles.shadowElevation_2,
            ]}>
            <PrimaryText size_10 isSemiBold isWhite={item.isSelected}>
              {item.title}
            </PrimaryText>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity
        onPress={() => handleFilterAndSearch('')}
        style={[styles.applyBtn, commonStyles.shadowElevation_2]}>
        <PrimaryText isWhite size_12 isSemiBold={true}>
          Apply
        </PrimaryText>
      </TouchableOpacity>

      <TextInput
        placeholder="Search by id"
        style={styles.placeholder}
        onChangeText={e => handleFilterAndSearch(e)}
        placeholderTextColor={colors.black}
        keyboardType="number-pad"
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
    flex: 1,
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

    minHeight: '100%',
    paddingBottom: 100,
    marginTop: 100,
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
    fontSize: 14,
    marginTop: 12,
    color: colors.pri,
  },

  cameraButton: {
    backgroundColor: GlobalStyle.Colors.Success,
    height: 40,
    borderRadius: 3,
    width: '80%',
    flex: 1,
  },
  card: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginHorizontal: 16,
  },
  filterBtn: {
    padding: 4,
    borderWidth: 1.2,
    borderRadius: 4,
    width: 88,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  applyBtn: {
    borderRadius: 4,
    padding: 4,
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginRight: 16,

    backgroundColor: colors.pri,
    marginTop: 12,
  },
  placeholder: {
    height: 40,
    padding: 4,
    borderWidth: 1,
    marginHorizontal: 12,
    borderRadius: 4,
    backgroundColor: colors.white,
    marginTop: 12,
    paddingLeft: 12,
    color: colors.black,
  },
});
