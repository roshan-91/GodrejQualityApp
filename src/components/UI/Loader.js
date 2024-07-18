import React, { useEffect } from 'react';
import {
    StyleSheet,
    View,
    Modal,
    Text,
    ActivityIndicator,
    BackHandler,
} from 'react-native';
import { sizes, colors, customFont } from '../../utils/theme';
import PrimaryText from './PrimaryText';

const Loader = ({ loading = false, loadingText, onClose }) => {
   
    useEffect(() => {
        const backAction = () => {
            if (loading) {
                onClose();
                return true; // Prevent default behavior (exit app)
            }
            return false; // Default behavior (exit app)
        };

        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction
        );

        return () => backHandler.remove();
    }, [loading, onClose]);

    return (
        <Modal
            transparent={true}
            animationType="none"
            visible={loading}
            onRequestClose={onClose} // Handle Android back button
        >
            <View style={styles.modalBackground}>
                <View style={styles.activityIndicatorWrapper}>
                    <ActivityIndicator size="large" color={colors.pri} />
                    {loadingText && (
                        <PrimaryText style={styles.loadingTitle}>{loadingText}</PrimaryText>
                    )}
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalBackground: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    activityIndicatorWrapper: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    loadingTitle: {
        marginTop: 10,
        fontSize: sizes.font_16,
        fontFamily: customFont.medium,
        color: colors.textPrimary,
    },
});

export default Loader;
