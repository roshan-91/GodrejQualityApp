import {StyleSheet, Text, View, SafeAreaView, Platform} from 'react-native';
import React from 'react';

const SafeView = ({children}) => {
  return <SafeAreaView style={{flex: 1}}>{children}</SafeAreaView>;
};

export default SafeView;

const styles = StyleSheet.create({});
