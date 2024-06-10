import { StyleSheet, Text, View, Modal, Image, Alert, Animated, Dimensions } from 'react-native';
import { useEffect, useState, useRef } from 'react';
import GlobalStyle from '../../constants/GlobalStyle';

import PrimaryButton from './PrimaryButton';
import CameraModel from './CameraModel';


import * as StringHelper from './../../utils/string.utils';

export default function MultipleImageModel({
    isVisible,
    onImageSelected,
    onClosePressed,
    defaultImages = undefined,
    disabled = false,
}) {
    const [isImageModel1Open, setIsImageModel1Open] = useState(false);
    const [isImageModel2Open, setIsImageModel2Open] = useState(false);
    const [isImageModel3Open, setIsImageModel3Open] = useState(false);

    const [button1BackgroundColor, setButton1BackgroundColor] = useState(
        StringHelper.Length(defaultImages[0]) > 0 ? GlobalStyle.Colors.Success : GlobalStyle.Colors.Accent
    );
    const [button2BackgroundColor, setButton2BackgroundColor] = useState(
        StringHelper.Length(defaultImages[1]) > 0 ? GlobalStyle.Colors.Success : GlobalStyle.Colors.Accent
    );
    const [button3BackgroundColor, setButton3BackgroundColor] = useState(
        StringHelper.Length(defaultImages[2]) > 0 ? GlobalStyle.Colors.Success : GlobalStyle.Colors.Accent
    );

    const onCancelPress = () => {
        onClosePressed();
        return;
    };

    const onSavePress = (index, capturedImage) => {
        if (disabled) {
            return;
        }
        onImageSelected(index, capturedImage);
        if (index === 1) {
            setButton1BackgroundColor(GlobalStyle.Colors.Success);
        }
        if (index === 2) {
            setButton2BackgroundColor(GlobalStyle.Colors.Success);
        }
        if (index === 3) {
            setButton3BackgroundColor(GlobalStyle.Colors.Success);
        }
        //onClosePressed();
    };

    return (
        <Modal animationType="slide" onRequestClose={onCancelPress} transparent={false} visible={isVisible}>
            <View style={styles.modelContainer}>
                <View style={styles.modalView}>
                    <PrimaryButton
                        title="Image 1"
                        buttonStyles={{ ...styles.button, backgroundColor: button1BackgroundColor }}
                        textStyles={{ ...styles.buttonText }}
                        onPress={() => setIsImageModel1Open(true)}
                    />
                    <PrimaryButton
                        title="Image 2"
                        buttonStyles={{ ...styles.button, backgroundColor: button2BackgroundColor }}
                        textStyles={{ ...styles.buttonText }}
                        onPress={() => setIsImageModel2Open(true)}
                    />
                    <PrimaryButton
                        title="Image 3"
                        buttonStyles={{ ...styles.button, backgroundColor: button3BackgroundColor }}
                        textStyles={{ ...styles.buttonText }}
                        onPress={() => setIsImageModel3Open(true)}
                    />
                    <PrimaryButton
                        title="Close"
                        buttonStyles={{ ...styles.button, ...styles.buttonSecondary, marginTop: 50 }}
                        textStyles={{ ...styles.buttonText, color: GlobalStyle.Colors.Accent }}
                        onPress={() => onCancelPress(true)}
                    />
                </View>
            </View>
            <CameraModel
                isVisible={isImageModel1Open}
                disabled={disabled}
                onClosePressed={() => {
                    setIsImageModel1Open(false);
                }}
                defaultImage={defaultImages && defaultImages[0]}
                onImageSelected={onSavePress.bind(this, 1)}
            />
            <CameraModel
                isVisible={isImageModel2Open}
                disabled={disabled}
                onClosePressed={() => {
                    setIsImageModel2Open(false);
                }}
                defaultImage={defaultImages && defaultImages[1]}
                onImageSelected={onSavePress.bind(this, 2)}
            />
            <CameraModel
                isVisible={isImageModel3Open}
                disabled={disabled}
                onClosePressed={() => {
                    setIsImageModel3Open(false);
                }}
                defaultImage={defaultImages && defaultImages[2]}
                onImageSelected={onSavePress.bind(this, 3)}
            />
        </Modal>
    );
}

const styles = StyleSheet.create({
    modelContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#DDD',
        paddingVertical: 30,
        paddingHorizontal: 30,
    },
    modalView: {
        backgroundColor: GlobalStyle.Colors.Secondary,
        borderRadius: 10,
        //flex: 1,
        width: '100%',
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.9,
        shadowRadius: 4,
        elevation: 5,
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        borderRadius: 10,
        marginBottom: 10,
    },
    buttonContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-around',
    },
    button: {
        backgroundColor: GlobalStyle.Colors.Accent,
        marginTop: 5,
        marginBottom: 5,
        borderRadius: 3,
        width: '100%',
        alignSelf: 'center',
        borderColor: GlobalStyle.Colors.Accent,
        borderWidth: 2,
    },
    buttonSecondary: {
        backgroundColor: 'transparent',
    },
    buttonRed: {
        backgroundColor: 'transparent',
        borderColor: GlobalStyle.Colors.Error,
    },
    buttonRedText: {
        color: GlobalStyle.Colors.Error,
    },
    buttonText: {
        color: GlobalStyle.Colors.Secondary,
        fontFamily: 'open-sans-bold',
        fontSize: 20,
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
    },
    contents: {
        flex: 1,
        alignSelf: 'stretch',
    },
    box: {
        borderWidth: 0,
        flexShrink: 1,
        height: Dimensions.get('window').height,
        width: Dimensions.get('window').width - 75,
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
});
