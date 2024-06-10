import { StyleSheet, Text, View, Modal, Image, Alert, Animated, Dimensions, FlatList } from 'react-native';
import { useEffect, useState, useRef } from 'react';
import GlobalStyle from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import WIRHistory_Item from './WIRHistory_Item';

export default function WIRHistoryModel({ isVisible, onClosePressed, HistoricData }) {
    
    const [HistoricData_final, setHistoricData_final] = useState([]);
    
    const onCancelPress = () => {
        onClosePressed();
        return;
    };
    
    if (HistoricData_final === []) {
        return (
            <Modal animationType="slide" onRequestClose={onCancelPress} transparent={false} visible={isVisible}>
                <View style={styles.modelContainer}>
                    <View style={styles.modalView}>
                        <Text>No Historical Data Available</Text>
                    </View>
                </View>
            </Modal>
        );
    }

    // HistoricData = HistoricData.map((data, index) => {
    //     return {
    //         ...data,
    //         index: index,
    //     };
    // });

    useEffect(() => {        
        if (HistoricData) {
            let tempData = HistoricData.map((data, index) => {
                return {
                    ...data,
                    index: index,
                };
            });
            setHistoricData_final(tempData);
        }
    }, [HistoricData]);

    const renderItem = ({ item }) => (
        <View style={{ width: '100%', flex: 2, padding: 5 }}>
            <WIRHistory_Item item={item} />
        </View>
    );

    return (
        <Modal animationType="slide" onRequestClose={onCancelPress} transparent={false} visible={isVisible}>
            <View style={styles.modelContainer}>
                <View style={styles.modalView}>
                    <FlatList data={HistoricData_final} renderItem={renderItem} keyExtractor={(item) => item.index} />
                    <PrimaryButton
                        title="Close"
                        buttonStyles={{ ...styles.button, marginTop: 10 }}
                        textStyles={{ ...styles.buttonText }}
                        onPress={() => onCancelPress(true)}
                    />
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modelContainer: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#DDD',
        paddingVertical: 20,
        paddingHorizontal: 20,
    },
    modalView: {
        backgroundColor: GlobalStyle.Colors.Secondary,
        borderRadius: 10,
        width: '100%',
        padding: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.9,
        shadowRadius: 4,
        elevation: 5,
        flexShrink: 1,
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
