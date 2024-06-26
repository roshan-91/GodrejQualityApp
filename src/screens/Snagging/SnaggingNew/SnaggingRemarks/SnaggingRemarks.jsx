import { View, StyleSheet, ScrollView, Text } from 'react-native';

import useSnaggingRemarks from './useSnaggingRemarks';
import GlobalStyle from '../../../../constants/GlobalStyle';
import PrimaryInput from '../../../../components/UI/PrimaryInput';
import PrimaryButton from '../../../../components/UI/PrimaryButton';
import CameraModel from '../../../../components/UI/CameraModel';
import Enums from '../../../../constants/Enums';
import SafeView from '../../../../components/UI/SafeView';
import Header from '../../../../components/UI/Header';

export default function SnaggingRemarks({ route, navigation }) {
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
        onVerificationPress
    ] = useSnaggingRemarks(route, navigation);

    let uploadButtonText = 'Attach Image';
    let uploadButtonIcon = 'camera';
    if (freezeControls) {
        uploadButtonText = 'View Image';
        uploadButtonIcon = 'ios-image-outline';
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
    if (type === Enums.SNAGGING_LIST_TYPE.PENDING_VERIFICATION_PMC) {
        buttonGroup = (
            <View style={{ paddingVertical: 50 }}>
                <PrimaryInput
                    label="Rejection Reason"
                    disabled={type === Enums.SNAGGING_LIST_TYPE.REJECTED_CONTRACTOR}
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
                {type === Enums.SNAGGING_LIST_TYPE.PENDING_VERIFICATION_PMC && (
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <PrimaryButton
                            title="Reject"
                            buttonStyles={styles.buttonDelete}
                            textStyles={styles.buttonTextDelete}
                            //onPress={onApproveRejectPress.bind(this, 'REJECT')}                            
                            onPress={onVerificationPress.bind(this, 1)}
                        />
                        <PrimaryButton
                            title="Approve"
                            buttonStyles={styles.button}
                            textStyles={styles.buttonText}
                            //onPress={onApproveRejectPress.bind(this, 'APPROVE')}
                            onPress={onVerificationPress.bind(this, 0)}
                        />
                    </View>
                )}
            </View>
        );
    }

    if (type === Enums.SNAGGING_LIST_TYPE.ONLINE_HISTORY) {
        buttonGroup = (
            <>
                
            </>
        );
    }

    return (
        <SafeView style={styles.root}>
            <Header title={"Snagging Details"}/>
            <ScrollView style={styles.container}>
                <PrimaryInput
                    label="Rectifications Comments"
                    disabled={freezeControls}
                    customStyle={styles.inputStyles}
                    invalid={!formValues.RootCause.isValid}
                    textInputConfig={{
                        placeholder: 'Enter Rectifications Comments',
                        autoCapitalize: 'sentences',
                        //autoComplete: 'email',
                        autoCorrect: true,
                        keyboardType: 'default',
                        onChangeText: onTextChanged.bind(this, 'RootCause'),
                        value: formValues.RootCause.value,
                    }}
                />

                {/* <PrimaryInput
                    label="Corrective Action"
                    disabled={freezeControls}
                    customStyle={styles.inputStyles}
                    invalid={!formValues.CorrectiveAction.isValid}
                    textInputConfig={{
                        placeholder: 'Enter Corrective Action',
                        autoCapitalize: 'sentences',
                        //autoComplete: 'email',
                        autoCorrect: true,
                        keyboardType: 'default',
                        onChangeText: onTextChanged.bind(this, 'CorrectiveAction'),
                        value: formValues.CorrectiveAction.value,
                    }}
                />

                <PrimaryInput
                    label="Preventive Action"
                    disabled={freezeControls}
                    customStyle={styles.inputStyles}
                    invalid={!formValues.PreventiveAction.isValid}
                    textInputConfig={{
                        placeholder: 'Enter Preventive Action',
                        autoCapitalize: 'sentences',
                        //autoComplete: 'email',
                        autoCorrect: true,
                        keyboardType: 'default',
                        onChangeText: onTextChanged.bind(this, 'PreventiveAction'),
                        value: formValues.PreventiveAction.value,
                    }}
                /> */}

                {/* Not Required Image Anymore Cause We Maintain History  */}
                {/* <PrimaryButton
                    title={uploadButtonText}
                    buttonStyles={styles.buttonCamera}
                    textStyles={{ ...styles.buttonText, fontFamily: 'open-sans', fontSize: 18 }}
                    iconName={uploadButtonIcon}
                    onPress={() => {
                        setIsImageModelOpen(true);
                    }}
                />

                <CameraModel
                    isVisible={isImageModelOpen}
                    disabled={freezeControls}
                    onClosePressed={() => {
                        setIsImageModelOpen(false);
                    }}
                    defaultImage={formValues.ImagePathContractor.value}
                    onImageSelected={onImageSelected}
                /> */}

                {buttonGroup}
            </ScrollView>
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
        paddingTop:12
    },
    inputStyles: {
        container: {
            marginBottom: 10,
        },
        label: {
            fontSize: 15,
        },
        input: {
            fontSize: 18,
        },
    },
    button: {
      
        marginTop: 10,
        marginBottom: 20,
        borderRadius: 4,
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
        backgroundColor: GlobalStyle.Colors.Accent,
        marginTop: 5,
        borderRadius: 3,
        width: '65%',
        alignSelf: 'center',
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
});
