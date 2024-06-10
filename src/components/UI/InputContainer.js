import { StyleSheet, Text, TextInput, View } from 'react-native';
import GlobalStyle, { neoFontFamily } from '../../constants/GlobalStyle.js';
import { colors } from '../../utils/theme.js';

export default function InputContainer({ label, invalid, customStyle, children }) {
    return (
        <View style={[styles.inputContainer, customStyle?.container]}>
            <Text style={[styles.label, invalid && styles.invalidLabel, customStyle?.label]}>{label}</Text>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    inputContainer: {
        paddingHorizontal: 4,
        paddingVertical: 8,
        borderRadius: 5,
        
    },
    label: {
        fontSize: 14,
        fontFamily: neoFontFamily.semibold,
        color: colors.priText,
        marginBottom: 0,
        paddingBottom:8
    },
    invalidLabel: {
        color: GlobalStyle.Colors.Error,
    },
});
