import React, { useEffect } from 'react';
import {
    StyleSheet,
    View,
    Modal,
    Text,
    ActivityIndicator,
    BackHandler,
    Alert
} from 'react-native';
import { sizes, colors, customFont } from '../../utils/theme';

const Loader = props => {
    const {
        loading,
        loadingText,
        onClose,
        ...attributes
    } = props;

    useEffect(() => {
        const backAction = () => {
            if (loading) {
                Alert.alert('Hold on!', 'Are you sure you want to close the loader?', [
                    {
                        text: 'Cancel',
                        onPress: () => null,
                        style: 'cancel',
                    },
                    { text: 'YES', onPress: () => onClose() },
                ]);
                return true;
            }
            return false;
        };

        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction
        );

        return () => backHandler.remove();
    }, [loading]);

    return (
        <Modal
            transparent={true}
            animationType={'none'}
            onRequestClose={onClose}
            visible={loading}
        >
            <View style={{ flex: 1, backgroundColor: '#00000040', alignItems: 'center', justifyContent: 'center' }}>
                <View style={styles.container}>
                    <ActivityIndicator size="large" color={colors.pri} />
                    <Text style={styles.loadingTitle}>{loadingText}</Text>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    activityIndicatorWrapper: {
        backgroundColor: '#FFFFFF',
        height: 100,
        width: 100,
        borderRadius: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around'
    },
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        backgroundColor: colors.white,
        padding: 20,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
        shadowOpacity: 0.26,
        elevation: 5,
    },
    loadingTitle: {
        fontSize: sizes.font_16,
        fontFamily: customFont.medium,
        color: colors.material.bluegrey[500],
        marginTop: 20
    }
});

export default Loader;
