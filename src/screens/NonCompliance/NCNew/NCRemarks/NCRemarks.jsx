import { View, StyleSheet, ScrollView, Text, ActivityIndicator } from 'react-native';

import useNCRemarks from './useNCRemarks';
import GlobalStyle from '../../../../constants/GlobalStyle';
import PrimaryInput from '../../../../components/UI/PrimaryInput';
import PrimaryButton from '../../../../components/UI/PrimaryButton';
import CameraModel from '../../../../components/UI/CameraModel';
import Enums from '../../../../constants/Enums';
import MultipleImageModel from './../../../../components/UI/MultipleImageModel';
import NCHistoryModel from './../../../../components/NCHistory/NCHistoryModel';
import SafeView from '../../../../components/UI/SafeView';
import Header from '../../../../components/UI/Header';
import YesNoModal from '../../../../components/UI/YesNoModal';

export default function NCRemarks({ route, navigation }) {
    const [
        formValues,
        onTextChanged,
        onSavePress,
        isImageModelOpen,
        setIsImageModelOpen,
        onImageSelected,
        isDataLoading,
        error,
        freezeControls,
        type,
        onApproveRejectPress,
        onApprovalImageSelected,
        isApprovalImageModelOpen,
        setIsApprovalImageModelOpen,
        freezeControlsApproval,
        isHistoryModelOpen,
        setIsHistoryModelOpen,
        ncData,
        onHistoryPress,
        historicalData,
        yesNoModal , setYesNoModal , noModal , setNoModal , setIsDataLoading
    ] = useNCRemarks(route, navigation);

    let uploadButtonText = '';
    let uploadButtonIcon = 'camera';
    if (freezeControls) {
        uploadButtonText = '';
        uploadButtonIcon = 'ios-image-outline'; 
    }
console.log('ldsakjfs;ad',type === Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR)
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

    let buttonGroup = (
        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', paddingVertical: 50 }}>
            <PrimaryButton
                title="Save Details"
                buttonStyles={{ ...styles.button, width: '80%' }}
                textStyles={{ ...styles.buttonText }}
                onPress={onSavePress.bind(this, 'SAVE_ONLY')}
            />
        </View>
    );
    if (type === Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC) {
        buttonGroup = (
            <View style={{ paddingVertical: 50 }}>
                <PrimaryInput
                    label="Rejection Reasons"
                    disabled={type === Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR}
                    customStyle={styles.inputStyles}
                    invalid={!formValues.RootCause.isValid}
                    textInputConfig={{
                        placeholder: 'Enter Rejection Reason',
                        autoCapitalize: 'sentences',
                        //autoComplete: 'email',
                        autoCorrect: true,
                        keyboardType: 'default',
                        onChangeText: onTextChanged.bind(this, 'RejectionReason'),
                        value: formValues.RejectionReason.value,
                    }}
                   
                />
                <MultipleImageModel
                    isVisible={isApprovalImageModelOpen}
                    disabled={freezeControlsApproval}
                    onClosePressed={() => {
                        setIsApprovalImageModelOpen(false);
                    }}
                    defaultImages={[
                        formValues.ApprovalImage.value,
                        formValues.ApprovalImage2.value,
                        formValues.ApprovalImage3.value,
                    ]}
                    onImageSelected={onApprovalImageSelected}
                />
                {type === Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC && (
                    <>
                        <PrimaryButton
                            title={uploadButtonText}
                            buttonStyles={styles.buttonCamera}
                            textStyles={{ ...styles.buttonText, fontFamily: 'open-sans', fontSize: 18 }}
                            iconName={'camera'}
                            onPress={() => {
                                setIsApprovalImageModelOpen(true);
                            }}
                        />
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <PrimaryButton
                                title="Reject"
                                buttonStyles={styles.buttonDelete}
                                textStyles={styles.buttonTextDelete}
                                onPress={() => setNoModal(true)}
                            />
                            <PrimaryButton
                                title="Approve"
                                buttonStyles={styles.button}
                                textStyles={styles.buttonText}
                                onPress={()=>setYesNoModal(true)}
                            />
                        </View>
                    </>
                )}
            </View>
        );
    }

    return (
        <SafeView style={styles.root}>
            <Header title={'NC Details'}/>
            <ScrollView style={styles.container}>
                <PrimaryInput
                    label="Root Cause"
                    disabled={freezeControls}
                    customStyle={styles.inputStyles}
                    invalid={!formValues.RootCause.isValid}
                    textInputConfig={{
                        placeholder: 'Enter Root Cause',
                        autoCapitalize: 'sentences',
                        //autoComplete: 'email',
                        autoCorrect: true,
                        keyboardType: 'default',
                        onChangeText: onTextChanged.bind(this, 'RootCause'),
                        value: formValues.RootCause.value,
                    }}
                    // voiceRecognitionIcon={!freezeControls}
                    // voiceText={onTextChanged.bind(this, 'RootCause')}
                />

                <PrimaryInput
                    label="Correction"
                    disabled={freezeControls}
                    customStyle={styles.inputStyles}
                    invalid={!formValues.CorrectiveAction.isValid}
                    textInputConfig={{
                        placeholder: 'Enter Correction',
                        autoCapitalize: 'sentences',
                        //autoComplete: 'email',
                        autoCorrect: true,
                        keyboardType: 'default',
                        onChangeText: onTextChanged.bind(this, 'CorrectiveAction'),
                        value: formValues.CorrectiveAction.value,
                    }}
                />

                <PrimaryInput
                    label="Corrective Action"
                    disabled={freezeControls}
                    customStyle={styles.inputStyles}
                    invalid={!formValues.PreventiveAction.isValid}
                    textInputConfig={{
                        placeholder: 'Enter Corrective Action',
                        autoCapitalize: 'sentences',
                        //autoComplete: 'email',
                        autoCorrect: true,
                        keyboardType: 'default',
                        onChangeText: onTextChanged.bind(this, 'PreventiveAction'),
                        value: formValues.PreventiveAction.value,
                    }}
                />

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-around',
                    }}
                >
                    {(type === Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC) === false && (
                        <PrimaryButton
                        mandatory={true}
                            title={uploadButtonText}
                            buttonStyles={styles.buttonCamera}
                            textStyles={{ ...styles.buttonText, fontFamily: 'open-sans', fontSize: 18 }}
                            iconName={uploadButtonIcon}
                            onPress={() => {
                                setIsImageModelOpen(true);
                            }}
                        />
                    )}

                    <PrimaryButton
                        title="History"
                        buttonStyles={{ ...styles.buttonCamera, width: '60%' }}
                        textStyles={{ ...styles.buttonText, fontFamily: 'open-sans', fontSize: 18 }}
                        iconName="documents-outline"
                        onPress={onHistoryPress}
                    />
                </View>

                <MultipleImageModel
                mandatory={(type === Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC) === false}
                     
                    isVisible={isImageModelOpen}
                    disabled={freezeControls}
                    onClosePressed={() => {
                        setIsImageModelOpen(false);
                    }}
                    defaultImages={[
                        formValues.ImagePathContractor.value,
                        formValues.ImagePathContractor2.value,
                        formValues.ImagePathContractor3.value,
                    ]}
                    onImageSelected={onImageSelected}
                />

                <NCHistoryModel
                    isVisible={isHistoryModelOpen}
                    onClosePressed={() => {
                        setIsHistoryModelOpen(false);
                    }}
                    HistoricData={historicalData}
                />

                {buttonGroup}
            </ScrollView>
            <YesNoModal
        onYesPress={onApproveRejectPress.bind(this, 'REJECT')}
        isVisible={noModal}
        closeModal={() => setNoModal(false)}
        image={require('../../../../assets/images/no.png')}
        message={'Are you sure you want to Reject this Data?'}
      />
      <YesNoModal
        onYesPress={onApproveRejectPress.bind(this, 'APPROVE')}
        isVisible={yesNoModal}
        closeModal={() => setYesNoModal(false)}
        image={require('../../../../assets/images/yes.png')}
        message={'Are you sure you want to Approve this Data?'}
      />
        </SafeView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        paddingVertical: 20,
      
    },
    container: {
        paddingHorizontal: 20,
        paddingTop:16
    },
    inputStyles: {
        container: {
            marginBottom: 10,
        },
        label: {
            fontSize: 15,
        },
        input: {
            fontSize: 14,
        },
    },
    button: {
        // backgroundColor: GlobalStyle.Colors.Accent,
        marginTop: 10,
        marginBottom: 20,
        borderRadius: 3,
        width: '48%',
        alignSelf: 'center',
     
    },
    buttonSecondary: {
        backgroundColor: 'transparent',
    },
    buttonText: {
        color: GlobalStyle.Colors.Secondary,
        fontFamily: 'open-sans-bold',
        fontSize: 20,
    },
    buttonCamera: {
     
        marginTop: 6,
        borderRadius: 4,
        width: '30%',
        alignSelf: 'flex-start',
    },
    buttonDelete: {
        backgroundColor: 'transparent',
        marginTop: 10,
        marginBottom: 20,
        borderRadius: 3,
        width: '48%',
        alignSelf: 'center',
        borderColor: GlobalStyle.Colors.Error,
        borderWidth: 1.5,
    },
    buttonTextDelete: {
        color: GlobalStyle.Colors.Error,
        fontFamily: 'open-sans-bold',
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
