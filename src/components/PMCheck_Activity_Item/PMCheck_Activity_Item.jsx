import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableWithoutFeedback, TextInput, ScrollView } from 'react-native';
import GlobalStyle, { neoFontFamily, size } from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import CameraModel from '../UI/CameraModel';

//import RadioForm, { RadioButton, RadioButtonInput, RadioButtonLabel } from './../UI/RadioButton/SimpleRadioButton.js';

import RadioButtons from '../UI/RadioButton/radio-buttons';

//import { RadioButton } from 'react-native-paper';
import PrimaryInput from '../UI/PrimaryInput';
import usePMCheck_Activity_Item from './usePMCheck_Activity_Item';
import PrimaryRadioList from '../UI/PrimaryRadioList';
import Enums from '../../constants/Enums';
import MultipleImageModel from '../UI/MultipleImageModel';
import { colors } from '../../utils/theme';

export default function PMCheck_Activity_Item({ checkListData, historicData, onDataChange, freezeControls = false, type }) {
    let initialOptions = ['PASS', 'FAIL', 'NA'];
    if (type === Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC) {
        //initialOptions = ['PASS', 'FAIL', 'NA'];
    }

  
    const [options, setOptions] = useState(initialOptions);

    const historyDetails = [];
    if (historicData !== undefined) {
        historicData.forEach((element) => {
            if (element.checkListId === checkListData.ItemId) {
                historyDetails.push(element);
            }
        });
    }
    
    const [
        radioValue,
        setRadioValue,
        isImageModel1Open,
        setIsImageModel1Open,
        isHistoryModelOpen,
        setIsHistoryModelOpen,
        onImageSelected,
        onRemarksChange,
        onRadioValueChange,
        onPMCDescriptionChange,
    ] = usePMCheck_Activity_Item(checkListData, onDataChange);

    let rejectionHighlight = null;
    let textColor = GlobalStyle.Colors.Primary;
    if (type === Enums.PMCHECK_LIST_TYPE.REJECTED_CONTRACTOR && radioValue === 'FAIL') {
        rejectionHighlight = (
            <View style={styles.rejectedTag}>
                <Text style={{ color: 'white' }}>Rejected</Text>
            </View>
        );
        textColor = GlobalStyle.Colors.Error;
    }

    if (
        (type === Enums.AUDIT_LIST_TYPE.REJECTED_CONTRACTOR ||
            type === Enums.AUDIT_LIST_TYPE.DOWNLOADED_CONTRACTOR ||
            type === Enums.SNAGGING_LIST_TYPE.REJECTED_CONTRACTOR ||
            type === Enums.SNAGGING_LIST_TYPE.DOWNLOADED_CONTRACTOR ||
            type === Enums.PMCHECK_LIST_TYPE.REJECTED_CONTRACTOR ||
            type === Enums.PMCHECK_LIST_TYPE.DOWNLOADED_CONTRACTOR) &&
        radioValue === 'FAIL'
    ) {
        rejectionHighlight = (
            <View style={styles.rejectedTag}>
                <Text style={{ color: 'white' }}>Rejected</Text>
            </View>
        );
        textColor = GlobalStyle.Colors.Error;
    }

    if (radioValue === true) {
        setRadioValue('PASS');
    }else if (radioValue === false){
        setRadioValue('FAIL');


    }


    return (
        <View style={styles.root}>
            <View style={styles.titleContainer}>
                <View style={{ flex: 1 }}>
                    <Text style={{ ...styles.title, color: textColor }}>
                        {checkListData.SerialNo}. {checkListData.ItemName}
                    </Text>
                </View>
                {/* <View>{rejectionHighlight}</View> */}
            </View>

            <View style={{ flexDirection: 'row' }}>
                <PrimaryRadioList options={options} onRadioValueChange={onRadioValueChange} radioValue={radioValue} />
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                {/*type !== Enums.PMCHECK_LIST_TYPE.ONLINE_HISTORY && (
                    <PrimaryButton
                        buttonStyles={{ ...styles.cameraButton, width: '20%' }}
                        iconName="camera"
                        textStyles={{ fontSize: 14 }}
                        title=""
                        onPress={() => setIsImageModel1Open(true)}
                    />
                )*/}
                {
                    <PrimaryButton
                    mandatory ={radioValue == "FAIL" ?true : false}
                        buttonStyles={{ ...styles.cameraButton, width: '20%' }}
                        iconName="camera"
                        textStyles={{ fontSize: 14 }}
                        title=""
                        onPress={() => setIsImageModel1Open(true)}
                    />
                }
                {/* {<PrimaryButton
                    buttonStyles={{ ...styles.cameraButton }}
                    iconName="documents-outline"
                    title="History"
                    textStyles={{ fontSize: 14 }}
                    onPress={() => setIsHistoryModelOpen(true)}
                />} */}
            </View>

            {(type === Enums.PMCHECK_LIST_TYPE.REJECTED_CONTRACTOR || type === Enums.PMCHECK_LIST_TYPE.DOWNLOADED_CONTRACTOR) && (
                <TextInput
                    placeholder="Contractor Remarks"
                    autoCapitalize="sentences"
                    placeholderTextColor={colors.textGrey}
                    //autoComplete= 'email'
                    autoCorrect={true}
                    keyboardType="default"
                    selectionColor="#AAA"
                    editable={
                        type === Enums.PMCHECK_LIST_TYPE.REJECTED_CONTRACTOR ||
                        type === Enums.PMCHECK_LIST_TYPE.DOWNLOADED_CONTRACTOR
                    }
                    style={styles.inputTextBox}
                    defaultValue={checkListData.Remarks}
                    onChangeText={onRemarksChange}
               
                />
            )}

            {(type === 0 ||
                type === Enums.PMCHECK_LIST_TYPE.OFFLINE_ENTRY ||
                type === Enums.PMCHECK_LIST_TYPE.PENDING_VERIFICATION_PMC ||
                type === Enums.PMCHECK_LIST_TYPE.ONLINE_HISTORY) && (
                <TextInput
                    placeholder="Client Remarks"
                    autoCapitalize="sentences"
                    //autoComplete= 'email'
                    autoCorrect={true}
                    keyboardType="default"
                    selectionColor="#AAA"
                    editable={
                        type === 0 ||
                        type === Enums.PMCHECK_LIST_TYPE.OFFLINE_ENTRY ||
                        type === Enums.PMCHECK_LIST_TYPE.PENDING_VERIFICATION_PMC
                    }
                    style={styles.inputTextBox}
                    defaultValue={checkListData.PMCDescription}
                    onChangeText={onPMCDescriptionChange}
                    placeholderTextColor={colors.textGrey}
                />
            )}

            <MultipleImageModel
                mandatory={radioValue == "FAIL" ?true : false}
                isVisible={isImageModel1Open}
                //disabled={freezeControls}
                onClosePressed={() => {
                    setIsImageModel1Open(false);
                }}
                defaultImages={[checkListData.ImagePath1, checkListData.ImagePath2, checkListData.ImagePath3]}
                onImageSelected={onImageSelected}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        // backgroundColor: GlobalStyle.Colors.Secondary,
        paddingHorizontal: 20,
        paddingVertical: 0,
        marginBottom: 15,
        borderRadius: 5,
    },
    titleContainer: {
        flexDirection: 'row',
    },
    title: {
        textAlign: 'justify',
        fontSize: size.size_14,
        fontFamily:neoFontFamily.semibold
    },
    cameraButton: {
        backgroundColor: colors.black,
        height: 40,
        borderRadius: 4,
        width: '45%',
    },
    historyButton: {
        backgroundColor: colors.transparent,
        borderWidth:2,
        borderColor:colors.historyBtn,
        height: 40,
        borderRadius: 4,
        width: '45%',
    },
    inputTextBox: {
        borderBottomColor: GlobalStyle.Colors.Primary,
        // borderBottomWidth: 1,
        color: GlobalStyle.Colors.Primary,
      paddingVertical:8,
      paddingHorizontal:12,
      borderRadius:4,
        marginTop: 10,
        fontSize: 14,
        backgroundColor:colors.white
    },
    rejectedTag: {
        padding: 5,
        width: '100%',
        backgroundColor: GlobalStyle.Colors.Error,
        borderRadius: 20,
    },
});
