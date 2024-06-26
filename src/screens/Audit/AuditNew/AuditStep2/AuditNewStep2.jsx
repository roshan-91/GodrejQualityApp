import { StyleSheet, Text, View, ScrollView, SectionList, TouchableHighlight, ActivityIndicator } from 'react-native';
import GlobalStyle, { neoFontFamily, size } from '../../../../constants/GlobalStyle';
import PrimaryButton from '../../../../components/UI/PrimaryButton';
import useAuditNewStep2 from './useAuditNewStep2';
import Enums from '../../../../constants/Enums';
import Audit_Activity_Item from './../../../../components/Audit_Activity_Item/Audit_Activity_Item';
import { colors } from '../../../../utils/theme';
import Header from '../../../../components/UI/Header';
import SafeView from '../../../../components/UI/SafeView';

export default function AuditNewStep2({ route, navigation }) {
    const [
        formValues,
        checkListDisplayData, 
        isDataLoading,
        error, 
        freezeControls,
        type,
        updateCheckListData,
        onSavePress,
        onContractorRemarksPress,
        onDownloadHistoricalDataPress,
        historicData
    ] = useAuditNewStep2(route, navigation);
    

    if (isDataLoading) {
        if (isDataLoading) {
            return (
                <View style={styles.loader}>
                    <ActivityIndicator size={80} color={GlobalStyle.Colors.Accent} />
                    <Text style={styles.loaderText}>Loading Data...</Text>
                </View>
            );
        }
    }

    if (error) {
        return (
            <View style={styles.loader}>
                <Text style={{ ...styles.loaderText, color: GlobalStyle.Colors.Error }}>Error : {error.toString()}</Text>
            </View>
        );
    }

    let buttonGroup = (
        <>
            <PrimaryButton
                title="Save"
                buttonStyles={{ ...styles.button, ...styles.buttonSecondary }}
                textStyles={{ ...styles.buttonText, color: GlobalStyle.Colors.Accent }}
                onPress={onSavePress.bind(this, 'SAVE_ONLY')}
            />
            <PrimaryButton
                title="Add New"
                buttonStyles={styles.button}
                textStyles={styles.buttonText}
                onPress={onSavePress.bind(this, 'SAVE_AND_NEW')}
            />
        </>
    );
    if (
        type === Enums.AUDIT_LIST_TYPE.PENDING_VERIFICATION_PMC ||
        type === Enums.AUDIT_LIST_TYPE.DOWNLOADED_CONTRACTOR ||
        type === Enums.AUDIT_LIST_TYPE.REJECTED_CONTRACTOR
    ) {
        buttonGroup = (
            <>
                <PrimaryButton 
                    title="Contractor Remarks"
                    buttonStyles={{ ...styles.button, width: '70%' }}
                    textStyles={styles.buttonText}
                    onPress={onContractorRemarksPress.bind(this, 0)}
                />
            </>
        );
    }

    if (type === Enums.AUDIT_LIST_TYPE.ONLINE_HISTORY) {
        buttonGroup = (
            <>
                <PrimaryButton
                    title="Contractor Remarks"
                    buttonStyles={{ ...styles.button, width: '70%' }}
                    textStyles={styles.buttonText}
                    onPress={onContractorRemarksPress.bind(this, 0)}
                />
            </>
        );
    }
  

    return (
        <SafeView style={styles.root}>
              <Header
        title={'Audit Details'}
       historyBtn={true}
        onTapHistory={onDownloadHistoricalDataPress}
      />
            
            <SectionList
                sections={checkListDisplayData}
                keyExtractor={(item, index) =>  index}
                renderItem={({ item  , index}) => (
                    <Audit_Activity_Item
                        type={type}
                         freezeControls={freezeControls}
                        checkListData={item}
                        historicData={historicData}
                        onDataChange={updateCheckListData}
                    />
                     
                )}
                renderSectionHeader={({ section: { title } }) => <Text style={styles.title}>{title}</Text>}
            />
            <View style={styles.buttonContainer}>{buttonGroup}</View>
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
