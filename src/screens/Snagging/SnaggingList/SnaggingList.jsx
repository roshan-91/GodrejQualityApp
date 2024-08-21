import {
  View,
  StyleSheet,
  FlatList,
  Text,
  BackHandler,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import useSnaggingList from './useSnaggingList';
import GlobalStyle, {neoFontFamily, size} from '../../../constants/GlobalStyle';
import AuditList_Item from '../../../components/AuditList_Item/AuditList_Item';
import FilterModel from './../../../components/UI/FilterModel';
import PrimaryButton from './../../../components/UI/PrimaryButton';
import {useEffect, useState} from 'react';
import PrimaryText from '../../../components/UI/PrimaryText';
import Header from '../../../components/UI/Header';
import SafeView from '../../../components/UI/SafeView';
import Loader from '../../../components/UI/Loader';
import {colors, commonStyles} from '../../../utils/theme';
import Enums from '../../../constants/Enums';
import AntDesign from 'react-native-vector-icons/AntDesign';
import DatePickerModal from '../../../components/UI/DatePickerModal';

export default function SnaggingList({route, navigation}) {
  const [
    snaggingDataList,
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
    downLoadSnag,
    
    handleDate,
    formValues,
    handleEndDates,
    dateValidationModal,
    setDateValidationModal,
    handleDownLoadSnag,
    handleClear,
  ] = useSnaggingList(route, navigation);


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
        data={snaggingDataList}
        keyExtractor={data => data.Id}
        renderItem={({item}) => (
          <View style={styles.listItem}>
            <AuditList_Item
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

  if (snaggingDataList.length === 0 && isDataLoading == false) {
    mainContent = (
      <View style={styles.loader}>
        <PrimaryText isCenter isSemiBold>
          No Details Available.
        </PrimaryText> 
      </View>
    );
  }

  return (
    <SafeView style={styles.root}>
      <Header
        title={'Snag List'}
        refreshBtn={true}
        onTapFilter={() => setIsModelOpen(true)}
        onTapRefresh={handleRefresh}
        
      />

{!(listType == Enums.SNAGGING_LIST_TYPE.OFFLINE_ENTRY ||
  listType == Enums.SNAGGING_LIST_TYPE.ONLINE_HISTORY) && (
    <TouchableOpacity
    onPress={downLoadSnag}
      style={[styles.topBtn, commonStyles.shadowElevation_5]}>
      <PrimaryText isWhite isSemiBold paddingRight={8}>
        Download Snag
      </PrimaryText>
      <AntDesign name="download" color={colors.white} size={12} />
    </TouchableOpacity>
)}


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

      {isDataLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size={80} color={colors.pri} />
        </View>
      ) : (
        <View style={styles.container}>{mainContent}</View>
      )}
       <DatePickerModal
        handleDownLoadSnag={handleDownLoadSnag}
        setDateValidationModal={setDateValidationModal}
        isVisible={dateValidationModal}
        handleDate={handleDate}
        formValues={formValues}
        handleEndDates={handleEndDates}
        handleClear ={handleClear}
        closeModal={()=>setDateValidationModal(false)}
      />
    </SafeView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    paddingBottom: 20,
    marginBottom: 60,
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
  topBtn: {
    flexDirection: 'row',
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',

    width: 160,
    alignSelf: 'flex-end',
    marginTop: 12,
    marginHorizontal: 16,
    borderRadius: 4,
    backgroundColor: colors.pri,
  },
});
