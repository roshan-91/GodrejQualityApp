import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Modal,
  ActivityIndicator,
} from 'react-native';
import GlobalStyle from './../../constants/GlobalStyle.js';
import useSubMenu from './useSubMenu.js';
import MenuItem from '../../components/UI/MenuItem.js';
import Header from '../../components/UI/Header.js';
import SafeView from '../../components/UI/SafeView.js';
import Loader from '../../components/UI/Loader.js';
import {colors} from '../../utils/theme.js';
import DateTimePicker from 'react-native-modal-datetime-picker';
import DatePickerModal from '../../components/UI/DatePickerModal.js';

export default function SubMenu({route, navigation}) {
  const [
    onMenuPress,
    menuItems,
    SessionData,
    isDataLoading,
    loadingDataText,
    menuTitle,
    setIsDataLoading,
    handleDate,
    formValues,
    handleEndDates,
    dateValidationModal,
    setDateValidationModal,
    handleDownLoadSnag,
    handleClear,
  ] = useSubMenu(route, navigation);

  return (
    <SafeView style={styles.root}>
      <Header title={menuTitle} />
      {/* <Modal 
        animationType="slide"
        transparent={false}
        visible={isDataLoading}
        onRequestClose={() => {
          Alert.alert("Please Wait", "App Will Start Once Data Is Updated.");
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <ActivityIndicator size={62} color={GlobalStyle.Colors.Secondary} />
            <Text style={styles.modelText}>{loadingDataText}</Text>
          </View>
        </View>
      </Modal> */}

      <View style={styles.menuItemContainer}>
      {menuItems
          .filter((menuItem) => {
            // If EmployeeRole is defined, check if it includes the current user's role
            if (menuItem.EmployeeRole) {
              return menuItem.EmployeeRole.includes(SessionData.UserRole);
            }

            // If no EmployeeRole is specified, fall back to the Access check
            if (!menuItem?.Access) {
              return true;
            }

            // Check if the user's category is in the Access list
            return menuItem.Access.includes(SessionData.Category);
          })
          .map((menuItem) => (
            <MenuItem
              temp={isDataLoading}
              navigation={navigation}
              key={menuItem.Id}
              menuData={menuItem}
              onPressHandler={onMenuPress.bind(this, menuItem)}
              isDataLoading={isDataLoading}
            />
          ))}

      </View>
      <Loader
        loading={isDataLoading}
        loadingText={'Please wait..'}
        onClose={() => setIsDataLoading(false)}
      />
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
  menuItemContainer: {
    paddingTop: 20,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    backgroundColor: GlobalStyle.Colors.Primary,
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modelText: {
    fontSize: 16,
    marginTop: 20,
    color: GlobalStyle.Colors.Secondary,
    textAlign: 'center',
  },
});
