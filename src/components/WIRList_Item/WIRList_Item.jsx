import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableHighlight } from 'react-native';
import GlobalStyle, { neoFontFamily } from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import Enums from '../../constants/Enums';
import * as StringHelper from './../../utils/string.utils';
import PrimaryText from '../UI/PrimaryText';


export default function WIRList_Item({ itemData, onEditPress, onDeletePress, type }) {
    itemData = itemData.item;
    const [detailsVisibility, setDetailsVisibility] = useState(false);
    const toggleVisibility = () => {
        setDetailsVisibility((currData) => {
            return !currData;
        });
    };

    let recordStatus = 'Pending';
    let headerBorderColor = GlobalStyle.Colors.Yellow;
    if (
        itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.OFFLINE_ENTRY ||
        itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.ONLINE_HISTORY
    ) {
        headerBorderColor = GlobalStyle.Colors.Success;
    }
    if (itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.ONLINE_HISTORY) {
        recordStatus = 'ADDED';
        /*        
        ADDED: 1,
        APPROVED: 2,
        REJECTED: 3,
        */
        if (itemData.ONLINE_STATUS === 2) {
            recordStatus = 'APPROVED';
        }
        if (itemData.ONLINE_STATUS === 3) {
            recordStatus = 'REJECTED';
        }
    }
    if (itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC && itemData.IsRejected === 0) {
        recordStatus = 'Approved';
        headerBorderColor = GlobalStyle.Colors.Success;
    }
    if (itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC && itemData.IsRejected === 1) {
        recordStatus = 'Rejected';
        headerBorderColor = GlobalStyle.Colors.Error;
    }

    if (itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR && itemData.RejectionSolved === 1) {
        recordStatus = 'Re-Fixed';
        headerBorderColor = GlobalStyle.Colors.Success;
    }

    if (itemData.ENTRY_TYPE === Enums.WIR_ENTRY_TYPE.QA_APPROVAL_PENDING) {
        recordStatus = 'Review Pending';
        if (itemData.IsQAApproved != -1) {
            if (itemData.IsQAApproved === 0) {
                recordStatus = 'WIR Rejected';
                headerBorderColor = GlobalStyle.Colors.Error;
            }
            if (itemData.IsQAApproved === 1) {
                recordStatus = 'WIR Approved';
                headerBorderColor = GlobalStyle.Colors.Success;
            }
        }
    }

    let buttonGroup = (
        <View style={{ ...styles.body, borderBottomWidth: 0 }}>
            <PrimaryButton
                title="Delete"
                buttonStyles={styles.buttonDelete}
                textStyles={styles.buttonTextDelete}
                onPress={onDeletePress.bind(this, itemData)}
            />
            <PrimaryButton
                title="Edit"
                buttonStyles={styles.button}
                textStyles={styles.buttonText}
                onPress={onEditPress.bind(this, itemData)}
            />
        </View>
    );

    if (type === Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC || type === Enums.WIR_LIST_TYPE.REJECTED_CONTRACTOR) {
        buttonGroup = (
            <View style={{ ...styles.body, borderBottomWidth: 0, justifyContent: 'center' }}>
                <PrimaryButton
                    title="Inspection"
                    buttonStyles={styles.button}
                    textStyles={styles.buttonText}
                    onPress={onEditPress.bind(this, itemData)}
                />
            </View>
        );
    }

    if (type === Enums.WIR_LIST_TYPE.ONLINE_HISTORY) {
        buttonGroup = (
            <View style={{ ...styles.body, borderBottomWidth: 0, justifyContent: 'center' }}>
                <PrimaryButton
                    title="View Details"
                    buttonStyles={styles.button}
                    textStyles={styles.buttonText}
                    onPress={onEditPress.bind(this, itemData)}
                />
            </View>
        );
    }

    if (type === Enums.WIR_LIST_TYPE.QA_APPROVAL_PENDING) {
        buttonGroup = (
            <>
                <View style={{ ...styles.body, borderBottomWidth: 0, justifyContent: 'center' }}>
                    <PrimaryButton
                        title="Approve Fixed WIR"
                        buttonStyles={{ ...styles.button, width: '80%' }}
                        textStyles={{ ...styles.buttonText }}
                        onPress={onEditPress.bind(this, itemData)}
                    />
                </View>
            </>
        );
    }
  

    return (
        <View style={styles.root}>
            <TouchableHighlight style={{ ...styles.header, borderBottomColor: headerBorderColor }} onPress={toggleVisibility}>
                <>
                    <View>
                        <PrimaryText isWhite isSemiBold isSizeMedium paddingBottom={4}>{itemData.ProjectName}</PrimaryText>
                       
                        <PrimaryText isWhite isSemiBold paddingBottom={4} >
                            {StringHelper.GetMinifiedString(itemData.ActivityName, 18)}
                        </PrimaryText>
                    </View>
                    <View>
                        <PrimaryText isWhite isSemiBold isSizeMedium paddingBottom={4}>ID : {itemData.OnlineDataId? itemData.OnlineDataId : itemData.Id}</PrimaryText>
                        <PrimaryText isWhite isSemiBold paddingBottom={4}>Date : {itemData.EntryDate}</PrimaryText>
                    </View>
                </>
            </TouchableHighlight>
            {detailsVisibility && (
                <TouchableHighlight>
                    <>
                        <View style={styles.body}>
                         
                            <PrimaryText numberOfLines={1} isSemiBold >Phase : {StringHelper.GetMinifiedString(itemData.PhaseName, 12)}</PrimaryText> 
                         
                       
                            <PrimaryText isSemiBold >Tower : {StringHelper.GetMinifiedString(itemData.TowerName, 12)}</PrimaryText>
                        </View>
                        <View style={styles.body}>
                            {/* <Text style={styles.bodyText}>Close: {itemData.ClosureDate}</Text> */}
                            <PrimaryText isSemiBold >Flat: {StringHelper.GetMinifiedString(itemData.FlatNo, 14)}</PrimaryText>
                            <PrimaryText isSemiBold >Status: {StringHelper.GetMinifiedString(recordStatus, 14)}</PrimaryText>
                        </View>
                        <View style={styles.body}>
                            <PrimaryText isSemiBold >Location: {itemData.MasterLocation}</PrimaryText>
                        </View>
                        <View style={{ ...styles.body }}>
                            <PrimaryText isSemiBold>Contractor : {itemData.ContractorName}</PrimaryText>
                        </View>
                        <View style={{ ...styles.body }}>
                            <PrimaryText isSemiBold  >Activity : {itemData.ActivityName}</PrimaryText>
                        </View>
                        {buttonGroup}
                    </>
                </TouchableHighlight>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: 'white',
        borderColor: '#2e3131',
        borderWidth: 1,
        borderRadius: 8,
    },
    header: {
        backgroundColor: '#2e3131',
        //backgroundColor: '#353b48',
        //backgroundColor: GlobalStyle.Colors.Primary,
        paddingHorizontal: 10,
        paddingVertical: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 3,
        borderBottomColor: GlobalStyle.Colors.Error,
        borderBottomWidth: 5,
    },
    // headerTextPrimary: {
    //     color: GlobalStyle.Colors.Secondary,
    //     fontFamily: 'open-sans-bold',
    //     fontSize: 16,
    //     paddingBottom: 5,
    //     borderBottomColor: '#CCCCCC',
    //     borderBottomWidth: 1,
    // },
    headerTextSecondary: {
        color: GlobalStyle.Colors.Secondary,
        fontFamily: 'open-sans-bold',
        fontSize: 16,
    },
    body: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderColor: '#CDCDCD',
        borderBottomWidth: 2,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    bodyText: {
        color: GlobalStyle.Colors.Accent,
        fontFamily: 'open-sans',
        fontSize: 16,
    },
    bodyTextBold: {
        color: GlobalStyle.Colors.Accent,
        fontFamily: 'open-sans-bold',
        fontSize: 16,
    },
    button: {
        backgroundColor: GlobalStyle.Colors.Accent,
        borderRadius: 8,
        width: '48%',
        alignSelf: 'center',
        borderColor: GlobalStyle.Colors.Accent,
        borderWidth: 1.2,
       paddingVertical:8,
       
        marginVertical:4
    },
    buttonText: {
        color: GlobalStyle.Colors.Secondary,
        fontFamily: neoFontFamily.semibold,
        fontSize: 16,
       
    },
    buttonDelete: {
        backgroundColor: "transparent",
        borderRadius: 8,
        width: "48%",
        alignSelf: "center",
        borderColor: GlobalStyle.Colors.Error,
        borderWidth: 1.2,
       paddingVertical:8, 
        marginVertical:4
      },
      buttonTextDelete: {
        color: GlobalStyle.Colors.Error,
        fontFamily: "open-sans",
        fontSize: 16,
      },
    buttonSecondary: {
        backgroundColor: 'transparent',
        borderRadius: 3,
        width: '48%',
        alignSelf: 'center',
        borderColor: GlobalStyle.Colors.Accent,
        borderWidth: 1.5,
        padding: 3,
    },
    buttonTextSecondary: {
        color: GlobalStyle.Colors.Accent,
        fontFamily: 'open-sans',
        fontSize: 20,
    },
    onlineStatusContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    onlineIndicator: {
        minHeight: 20,
        minWidth: 20,
        borderRadius: 20,
    },
});
