import { useState, useEffect } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import GlobalStyle, { neoFontFamily, size } from './../../constants/GlobalStyle.js';
import * as SqliteHelper from './../../utils/sqlite.utils';
import PrimaryText from './PrimaryText.js';
import { colors } from '../../utils/theme.js';

export default function MenuItem({ menuData, onPressHandler, navigation, temp }) {
    const [pendingCount, setPendingCount] = useState(false);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            getListCount(temp);
        });
        getListCount(temp);
        // Return the function to unsubscribe from the event so it gets removed on unmount
        return unsubscribe;
    }, [navigation, temp]);
  

    function getListCount() {
        if (menuData.FunctionName != undefined) {
            console.log(menuData.FunctionName);
            SqliteHelper.GetListCount(menuData.FunctionName).then((count) => {
                setPendingCount(count);
            });
        }
    }

    return (
        <Pressable style={styles.container} android_ripple={{ color: GlobalStyle.Colors.Accent }} onPress={onPressHandler}>
            <PrimaryText style={styles.text}>{menuData.Title}</PrimaryText>
            {pendingCount && (
                <View style={styles.bubbleContainer}>
                    <Text style={styles.bubbleText}>{pendingCount}</Text>
                </View>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 12,
        backgroundColor: 'white',
        color: GlobalStyle.Colors.Accent,
        marginTop: 12,
     
       
        borderRadius: 8,
        marginHorizontal: 20,
        flexDirection: 'row',
        backgroundColor:colors.white
    },
    bubbleContainer: {
        backgroundColor: GlobalStyle.Colors.Primary,
        padding: 5,
        paddingHorizontal: 20,
        borderRadius: 50,
        justifyContent: 'center',
    },
    bubbleText: {
        textAlign: 'right',
        fontSize: 16,
        fontFamily: 'open-sans-bold',
        color: GlobalStyle.Colors.Secondary,
    },
    text: {
        textAlign: 'left',
        flex: 1,
        width: '100%',
        fontSize: size.md,
        fontFamily: neoFontFamily.semibold,
        padding: 4,
    },
});
