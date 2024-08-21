import { StyleSheet, Text, View, ScrollView, SectionList, TouchableHighlight, ActivityIndicator } from 'react-native';
import GlobalStyle, { neoFontFamily, size } from '../../../../constants/GlobalStyle';
import PrimaryButton from '../../../../components/UI/PrimaryButton';

import Enums from '../../../../constants/Enums';
import PMCheck_Activity_Item from '../../../../components/PMCheck_Activity_Item/PMCheck_Activity_Item';
import useRHCheckNewStep2 from './useRHCheckNewStep2';
import SafeView from '../../../../components/UI/SafeView';
import Header from '../../../../components/UI/Header';
import { colors } from '../../../../utils/theme';



export default function RHCheckStep2({ route, navigation }) {
    const [
        formValues,
        checkListDisplayData,
        isDataLoading,
        error,
        freezeControls,
        type,
        updateCheckListData,
        onSavePress,
        saveLoading, 
    ] = useRHCheckNewStep2(route, navigation);
   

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
                isLoading={ saveLoading}
            />
            <PrimaryButton
                title="Add New"
                buttonStyles={styles.button}
                textStyles={styles.buttonText}
                onPress={onSavePress.bind(this, 'SAVE_AND_NEW')}
                isLoading={ saveLoading}
            />
        </>
    );
    // if (
    //     type === Enums.PMCHECK_LIST_TYPE.PENDING_VERIFICATION_PMC ||
    //     type === Enums.PMCHECK_LIST_TYPE.DOWNLOADED_CONTRACTOR ||
    //     type === Enums.PMCHECK_LIST_TYPE.REJECTED_CONTRACTOR
    // ) {
    //     buttonGroup = (
    //         <>
    //             <PrimaryButton
    //                 title="Contractor Remarks"
    //                 buttonStyles={{ ...styles.button, width: '70%' }}
    //                 textStyles={styles.buttonText}
    //                 onPress={onContractorRemarksPress.bind(this, 0)}
    //             />
    //         </>
    //     );
    // }

    if (type === Enums.RHCHECK_LIST_TYPE.ONLINE_HISTORY) {
        buttonGroup = (
            <>
                {/* <PrimaryButton
                    title="Contractor Remarks"
                    buttonStyles={{ ...styles.button, width: '70%' }}
                    textStyles={styles.buttonText}
                    onPress={onContractorRemarksPress.bind(this, 0)}
                /> */}
            </>
        );
    }

    return (
        <SafeView style={styles.root}>
            <Header title={'RH Check List'}/>
            <SectionList
                sections={checkListDisplayData}
                keyExtractor={(item, index) => item.ItemId + index}
                renderItem={({ item }) => (
                    <PMCheck_Activity_Item
                        type={type}
                        freezeControls={freezeControls}
                        checkListData={item}
                        //historicData={formValues.HistoricData}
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
