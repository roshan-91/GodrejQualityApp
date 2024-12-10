import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SectionList,
  TouchableHighlight,
  ActivityIndicator,
} from 'react-native';
import WIC_Activity_Item from './../../../../components/WIC_Activity_Item/WIC_Activity_Item';
import GlobalStyle, {
  neoFontFamily,
  size,
} from '../../../../constants/GlobalStyle';
import PrimaryButton from './../../../../components/UI/PrimaryButton';
import useWIRNewStep2 from './useWIRNewStep2';
import WIRList_Item from './../../../../components/WIRList_Item/WIRList_Item';
import Enums from '../../../../constants/Enums';
import Header from '../../../../components/UI/Header';
import SafeView from '../../../../components/UI/SafeView';
import {colors} from '../../../../utils/theme';
import YesNoModal from '../../../../components/UI/YesNoModal';
import Loader from '../../../../components/UI/Loader';

export default function WIRNewStep2({route, navigation}) {
  const [
    formValues,
    checkListDisplayData,
    isDataLoading,
    error,
    freezeControls,
    type,
    updateCheckListData,
    onSavePress,
    onVerificationPress,
    onDownloadHistoricalDataPress,
    historicData,
    onApproveRejectPress,
    yesNoModal,
    setYesNoModal,
    noModal,
    setNoModal,
    setIsDataLoading,
    saveLoading,
  ] = useWIRNewStep2(route, navigation);


  // if (isDataLoading) {
  //   if (isDataLoading) {
  //     return (
  //       <View style={styles.loader}>
  //         <ActivityIndicator size={80} color={GlobalStyle.Colors.Accent} />
  //         <Text style={styles.loaderText}>Loading Data...</Text>
  //       </View>
  //     );
  //   }
  // }

  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={{...styles.loaderText, color: GlobalStyle.Colors.Error}}>
          Error : {error.toString()}
        </Text>
      </View>
    );
  }

  let buttonGroup = (
    <>
      <PrimaryButton
        title="Save"
        buttonStyles={{...styles.button, ...styles.buttonSecondary}}
        textStyles={{...styles.buttonText, color: GlobalStyle.Colors.Accent}}
        onPress={onSavePress.bind(this, 'SAVE_ONLY')}
         isLoading={saveLoading}
      />
      <PrimaryButton
        title="Add New"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={onSavePress.bind(this, 'SAVE_AND_NEW')}
        isLoading={saveLoading}
      />
    </>
  );
  if (type === Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC ||type === Enums.WIR_LIST_TYPE.QUALITY_VERIFICATION_PMC ) {
    buttonGroup = (
      <>
        <PrimaryButton
          title="Reject"
          buttonStyles={{...styles.button, ...styles.buttonReject}}
          textStyles={{...styles.buttonText, color: GlobalStyle.Colors.Error}}
          onPress={() => setNoModal(true)}
        />
        <PrimaryButton
          title="Approve"
          buttonStyles={styles.button}
          textStyles={styles.buttonText}
          onPress={() => setYesNoModal(true)}
        />
      </>
    );
  }

  if (type === Enums.WIR_LIST_TYPE.QA_APPROVAL_PENDING) {
    buttonGroup = (
      <>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <PrimaryButton
            title="Approve"
            buttonStyles={{...styles.buttonCamera, width: '45%'}}
            textStyles={{
              ...styles.buttonText,
              fontFamily: 'open-sans', 
              fontSize: 14,
            }}
            //iconName="documents-outline"
            onPress={() => onApproveRejectPress(1)}
          />
          <PrimaryButton
            title="Reject"
            buttonStyles={{...styles.buttonCamera, width: '45%'}}
            textStyles={{
              ...styles.buttonText,
              fontFamily: 'open-sans',
              fontSize: 14,
            }}
            //iconName="documents-outline"
            onPress={() => onApproveRejectPress(0)}
          />
        </View>
      </>
    );
  }

  if (type === Enums.WIR_LIST_TYPE.ONLINE_HISTORY) {
    buttonGroup = (
      <>
        <View style={{flexDirection: 'row', justifyContent: 'center'}}></View>
      </>
    );
  }

  return (
    <SafeView style={styles.root}>
      <Header
        title={'WIR Details'}
        historyBtn={true}
        onTapHistory={onDownloadHistoricalDataPress}
      />
      {/* <PrimaryButton
        title="Refresh Historical Data"
        buttonStyles={{ ...styles.button, width: "90%", marginTop: 10 }}
        textStyles={styles.buttonText}
        onPress={onDownloadHistoricalDataPress}
      /> */}
      <SectionList
        sections={checkListDisplayData}
        style={styles.sectionList}
        keyExtractor={(item, index) => item.ItemId + index}
        renderItem={({item}) => ( 
          <WIC_Activity_Item
            type={type}
            freezeControls={freezeControls}
            checkListData={item}
            historicData={historicData}
            onDataChange={updateCheckListData}
          />
        )}
        renderSectionHeader={({section: {title}}) => (
          <Text style={styles.title}>{title}</Text>
        )}
      />
      <View style={styles.buttonContainer}>{buttonGroup}</View>
      <YesNoModal
        onYesPress={onVerificationPress.bind(this, 1)}
        isVisible={noModal}
        closeModal={() => setNoModal(false)}
        image={require('../../../../assets/images/no.png')}
        message={'Are you sure you want to Reject this Data?'}
      />
      <YesNoModal
        onYesPress={onVerificationPress.bind(this, 0)}
        isVisible={yesNoModal}
        closeModal={() => setYesNoModal(false)}
        image={require('../../../../assets/images/yes.png')}
        message={'Are you sure you want to Approve this Data?'}
      />
      <Loader loading={isDataLoading} onClose={() => setIsDataLoading(false)} />
    </SafeView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  sectionList: {},
  title: {
    backgroundColor: colors.blue_grey_300,
    color: GlobalStyle.Colors.Secondary,
    padding: 10,
    fontFamily: neoFontFamily.semibold,
    fontSize: size.size_16,
    textAlign: 'center',
    borderRadius: 4,
    margin: 10,
  },
  activityContainer: {},
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 12,
  },
  button: {
    // backgroundColor: GlobalStyle.Colors.Accent,
    borderRadius: 4,
    width: '45%',
    alignSelf: 'center',
    borderColor: colors.btn,
    borderWidth: 2,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
  },
  buttonReject: {
    backgroundColor: 'transparent',
    borderColor: GlobalStyle.Colors.Error,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: 'open-sans',
    fontSize: size.size_14,
  },
  loader: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    alignContent: 'center',
    textAlign: 'center',
    fontFamily: 'open-sans',
    fontSize: 20,
    marginTop: 20,
  },
});
