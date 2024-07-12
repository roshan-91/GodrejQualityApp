import { View, StyleSheet, Text, ScrollView, ActivityIndicator } from 'react-native';
import * as UIHelper from '../../../utils/uiHelper.utils';

import GlobalStyle from '../../../constants/GlobalStyle';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import PrimaryInput from '../../../components/UI/PrimaryInput';
import useNCFaitAccompli from './useNCFaitAccompli';
import Header from '../../../components/UI/Header';
import SafeView from '../../../components/UI/SafeView';

export default function NCFaitAccompli({ route, navigation }) {
    const [onNextPress, formValues, isDataLoading, error, onTextChanged] = useNCFaitAccompli(route, navigation);

    if (isDataLoading) {
        if (isDataLoading) {
            return (
                <View style={styles.loader}>
                    <ActivityIndicator size={80} color={GlobalStyle.Colors.Accent} />
                    <Text style={styles.loaderText}>Loading Data...</Text>
                </View>
            );
        }
    }

    if (error) {
        return (
            <View style={styles.loader}>
                <Text style={{ ...styles.loaderText, color: GlobalStyle.Colors.Error }}>Error : {error.toString()}</Text>
            </View>
        );
    }

    return (
        <SafeView style={styles.root}>
            <Header title={"NC Details"}/>
            <ScrollView style={styles.container}>
                <PrimaryInput
                    label="NC Id"
                    customStyle={styles.inputStyles}
                    //invalid={!formValues.MasterLocation.isValid}
                    invalid={false}
                    textInputConfig={{
                        placeholder: 'Enter NC Id',
                        autoCapitalize: 'sentences',
                        //autoComplete: 'email',
                        autoCorrect: true,
                        keyboardType: 'number-pad',
                        onChangeText: onTextChanged.bind(this, 'Id'),
                        //value: formValues.Id,
                    }}
                />

                <PrimaryButton
                    title="View Nc Details"
                    buttonStyles={styles.button}
                    textStyles={{
                        color: GlobalStyle.Colors.Secondary,
                        fontFamily: 'open-sans-bold',
                    }}
                    onPress={onNextPress}
                />
            </ScrollView>
        </SafeView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        paddingVertical: 10,
    },
    container: {
        paddingHorizontal: 20,
    },
    button: {
        backgroundColor: GlobalStyle.Colors.Accent,
        marginTop: 30,
        paddingHorizontal:30,
        borderRadius: 3,
        width: '70%',
        alignSelf: 'center',
    },
    loader: {
        flex: 1,
        alignContent: 'center',
        justifyContent: 'center',
    },
    loaderText: {
        alignContent: 'center',
        textAlign: 'center',
        fontFamily: 'open-sans',
        fontSize: 20,
        marginTop: 20,
    },
});
