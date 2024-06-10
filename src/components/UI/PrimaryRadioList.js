import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableWithoutFeedback, TextInput, ScrollView } from 'react-native';
import RadioButtons from './../UI/RadioButton/radio-buttons';
import GlobalStyle from './../../constants/GlobalStyle';

function renderOption(option, selected, onSelect, index) {
    const textStyle = {
        color: 'black',
        flex: 2,
        fontSize: 15,
        alignSelf: 'center',
        padding: 0,
    };
    const baseStyle = {
        flexDirection: 'row',
        width: '33.3%',
        paddingHorizontal: 15,
    };
    let style = baseStyle;
    let checkMarkColor;

    if (selected) {
        checkMarkColor = GlobalStyle.Colors.Success;
    } else {
        checkMarkColor = '#E6E6E6';
    }

    return (
        <TouchableWithoutFeedback onPress={onSelect} key={index}>
            <View style={style}>
                <View
                    style={{
                        backgroundColor: checkMarkColor,
                        fontWeight: 'bold',
                        width:20,
                        height:20,
                        marginHorizontal:5,
                        borderRadius:10,
                        alignSelf: 'center',
                    }}
                >
                    
                </View>
                <Text style={textStyle}>{option}</Text>
            </View>
        </TouchableWithoutFeedback>
    );
}

function renderContainer(options) {
    return (
        <View
            style={{
                backgroundColor: 'white',
                padding: 5,
                flexDirection: 'row',
            }}
        >
            {options}
        </View>
    );
}

export default function PrimaryRadioList({ options, onRadioValueChange, radioValue, freezeControls }) {
    return (
        <View style={{ flex: 1 }}>
            <View>
                <View
                    style={{
                        padding: 5,
                    }}
                >
                    <RadioButtons
                        options={options}
                        onSelection={onRadioValueChange}
                        selectedOption={radioValue}
                        renderOption={renderOption}
                        renderContainer={renderContainer}
                    />
                </View>
            </View>
        </View>
    );
}
