import { StyleSheet, Text, View, ScrollView, SectionList, TouchableHighlight, ActivityIndicator } from 'react-native';
import GlobalStyle from '../../../../constants/GlobalStyle';
import PrimaryButton from '../../../../components/UI/PrimaryButton';
import useSnaggingNewStep2 from './useSnaggingNewStep2';
import Enums from '../../../../constants/Enums';
import Audit_Activity_Item from './../../../../components/Audit_Activity_Item/Audit_Activity_Item';

export default function SnaggingNewStep2({ route, navigation }) {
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
        historicData,
        sessionData,
    ] = useSnaggingNewStep2(route, navigation);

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
        type === Enums.SNAGGING_LIST_TYPE.PENDING_VERIFICATION_PMC ||
        type === Enums.SNAGGING_LIST_TYPE.DOWNLOADED_CONTRACTOR ||
        type === Enums.SNAGGING_LIST_TYPE.REJECTED_CONTRACTOR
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

    if (type === Enums.SNAGGING_LIST_TYPE.ONLINE_HISTORY) {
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
        <View style={styles.root}>
            <PrimaryButton
                title="Refresh Historical Data"
                buttonStyles={{ ...styles.button, width: '90%', marginTop: 10 }}
                textStyles={styles.buttonText}
                onPress={onDownloadHistoricalDataPress}
            />
            <SectionList
                sections={checkListDisplayData}
                keyExtractor={(item, index) => item.ItemId + index}
                renderItem={({ item }) => (
                    <Audit_Activity_Item
                        type={type}
                        freezeControls={freezeControls}
                        checkListData={item}
                        historicData={historicData}
                        onDataChange={updateCheckListData}
                        isSnagActivity={true}
                        _sessionData={sessionData}
                    />
                )}
                renderSectionHeader={({ section: { title } }) => <Text style={styles.title}>{title}</Text>}
            />
            <View style={styles.buttonContainer}>{buttonGroup}</View>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        backgroundColor: 'white',
        padding: 0,
        flex: 1,
    },
    title: {
        backgroundColor: GlobalStyle.Colors.Primary,
        color: GlobalStyle.Colors.Secondary,
        padding: 10,
        fontFamily: 'open-sans',
        fontSize: 18,
        textAlign: 'center',
        borderRadius: 5,
        margin: 10,
    },
    activityContainer: {},
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        padding: 20,
    },
    button: {
        backgroundColor: GlobalStyle.Colors.Accent,
        borderRadius: 3,
        width: '45%',
        alignSelf: 'center',
        borderColor: GlobalStyle.Colors.Accent,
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
        fontSize: 20,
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
