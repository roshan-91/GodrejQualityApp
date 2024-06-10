import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions, Image } from 'react-native';
import GlobalStyle from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import Enums from '../../constants/Enums';
import * as DateTimeHelper from '../../utils/datetime.utils';
import CameraModel from '../UI/CameraModel';
import ImageViewer from '../UI/ImageViewer';

export default function PMCheckFailedHistory_Item({ item }) {
    const [isImageModel1Open, setIsImageModel1Open] = useState(false);
    const [isImageModel2Open, setIsImageModel2Open] = useState(false);
    const [isImageModel3Open, setIsImageModel3Open] = useState(false);

    // console.log('====================================');
    // console.log(item);
    // console.log('====================================');

    let imagePath1 = item.rejectedImagePath1;
    let imagePath2 = item.rejectedImagePath2;
    let imagePath3 = item.rejectedImagePath3;
    if (item.opration === 'AuditFix') {
        imagePath1 = item.attachmentFile1Path;
        imagePath2 = item.attachmentFile2Path;
        imagePath3 = item.attachmentFile3Path;
    }

    let headerTitle = 'Created By';
    if (item.opration === 'insert') {
        //return <></>;
        headerTitle = 'Created By';

        imagePath1 = item.attachmentFile1Path;
        imagePath2 = item.attachmentFile2Path;
        imagePath3 = item.attachmentFile3Path;
    }
    if (item.opration === 'AuditFix') {
        headerTitle = 'Compliance By';
    }
    if (item.opration === 'AuditReject') {
        headerTitle = 'Rejected By';
    }
    if (item.opration === 'approve') {
        headerTitle = 'Approved By';
    }

    let bodyContent = (
        <>
            <Text style={styles.headerTextSecondary}>
                <Text style={{ fontFamily: 'open-sans-bold' }}>Activity</Text> : {item.activityNCName}
            </Text>
            <Text style={styles.headerTextSecondary}>
                <Text style={{ fontFamily: 'open-sans-bold' }}>NC</Text> : {item.ncName}
            </Text>
        </>
    );
    if (item.opration === 'insert') {
        bodyContent = (
            <>
                <Text style={styles.headerTextSecondary}>
                    <Text style={{ fontFamily: 'open-sans-bold' }}>Remarks : {item.pmcDescription}</Text>
                </Text>                
            </>
        );
    }
    if (item.opration === 'AuditFix') {
        bodyContent = (
            <>
                <Text style={styles.headerTextSecondary}>
                    <Text style={{ fontFamily: 'open-sans-bold' }}>Root Cause</Text> : {item.rootCase}
                </Text>
                <Text style={styles.headerTextSecondary}>
                    <Text style={{ fontFamily: 'open-sans-bold' }}>Correction</Text> : {item.correctiveAction}
                </Text>
                <Text style={styles.headerTextSecondary}>
                    <Text style={{ fontFamily: 'open-sans-bold' }}>Corrective Action</Text> : {item.correction}
                </Text>
            </>
        );
    }
    if (item.opration === 'AuditReject') {
        bodyContent = (
            <>
                <Text style={styles.headerTextSecondary}>
                    <Text style={{ fontFamily: 'open-sans-bold' }}>Reason</Text> : {item.rejectReason}
                </Text>
            </>
        );
    }

    return (
        <View style={styles.root}>
            <Text style={styles.headerTextPrimary}>
                {headerTitle} {item.oprationByName}
            </Text>
            <Text style={styles.headerTextPrimary}>On {DateTimeHelper.ConvertToUserFormatWithTime(item.backupDate)}</Text>

            <View>{bodyContent}</View>
            <View style={styles.imageContainer}>
                {imagePath1 && (
                    <TouchableOpacity
                        activeOpacity={0.4}
                        onPress={() => {
                            setIsImageModel1Open(true);
                        }}
                    >
                        <ImageViewer style={styles.image} imagePath={imagePath1} />
                        <CameraModel
                            isVisible={isImageModel1Open}
                            disabled={true}
                            onClosePressed={() => {
                                setIsImageModel1Open(false);
                            }}
                            defaultImage={imagePath1}
                        />
                    </TouchableOpacity>
                )}
                {imagePath2 && (
                    <TouchableOpacity
                        activeOpacity={0.4}
                        onPress={() => {
                            setIsImageModel2Open(true);
                        }}
                    >
                        <ImageViewer style={styles.image} imagePath={imagePath2} />
                        <CameraModel
                            isVisible={isImageModel2Open}
                            disabled={true}
                            onClosePressed={() => {
                                setIsImageModel2Open(false);
                            }}
                            defaultImage={imagePath2}
                        />
                    </TouchableOpacity>
                )}
                {imagePath3 && (
                    <TouchableOpacity
                        activeOpacity={0.4}
                        onPress={() => {
                            setIsImageModel3Open(true);
                        }}
                    >
                        <ImageViewer style={styles.image} imagePath={imagePath3} />
                        <CameraModel
                            isVisible={isImageModel3Open}
                            disabled={true}
                            onClosePressed={() => {
                                setIsImageModel3Open(false);
                            }}
                            defaultImage={imagePath3}
                        />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: 'white',
        borderColor: GlobalStyle.Colors.Accent,
        borderWidth: 1,
        borderRadius: 3,
        width: Dimensions.get('window').width - 70,
    },
    imageContainer: {
        flex: 1,
        width: '100%',
        flexDirection: 'row',
        marginVertical: 10,
        justifyContent: 'space-around',
    },
    image: {
        flex: 1,
        width: (Dimensions.get('window').width - 70) / 3.33,
        height: (Dimensions.get('window').width - 70) / 3.33,
        resizeMode: 'cover',
        flexShrink: 1,
        borderColor: GlobalStyle.Colors.Accent,
        borderWidth: 1,
    },
    headerTextPrimary: {
        color: GlobalStyle.Colors.Secondary,
        fontFamily: 'open-sans-bold',
        backgroundColor: GlobalStyle.Colors.Primary,
        fontSize: 15,
        paddingBottom: 5,
        borderBottomColor: '#CCCCCC',
        borderBottomWidth: 0,
        paddingVertical: 3,
        paddingHorizontal: 5,
    },
    headerTextSecondary: {
        color: GlobalStyle.Colors.Primary,
        fontFamily: 'open-sans',
        fontSize: 14,
        borderBottomColor: '#CCCCCC',
        borderBottomWidth: 1,
        paddingVertical: 3,
        paddingHorizontal: 5,
        textAlign: 'justify',
    },
});
