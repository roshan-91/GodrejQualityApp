import {StyleSheet, Text, View, FlatList} from 'react-native';
import React, {useEffect, useState} from 'react';
import SafeView from '../../components/UI/SafeView';
import Header from '../../components/UI/Header';
import PrimaryText from '../../components/UI/PrimaryText';
import {colors, commonStyles} from '../../utils/theme';
import PrimaryButton from '../../components/UI/PrimaryButton';
import * as AsyncStorage from '../../store/LocalStorage';
import {AsyncStorageKeyName} from '../../constants/RouteName';

const ErrorLog = () => {
  const [data, setData] = useState([]);
  const clearData = async () => {
    AsyncStorage.RemoveData(AsyncStorageKeyName.errorLog);
    setData(await AsyncStorage.GetData(AsyncStorageKeyName.errorLog));
  };

  useEffect(() => {
    const getInitialData = async () => {
      setData(await AsyncStorage.GetData(AsyncStorageKeyName.errorLog));
    };

    getInitialData();
  }, []);

  return (
    <SafeView style={styles.root}>
      <Header title={'Error Log'} />
      <View style={styles.main}>
        {data?.length > 0 && data ? (
          <>
            <FlatList
              data={data}
              renderItem={({item, index}) => {
                return (
                  <View style={[styles.card, commonStyles.shadowElevation_5]}>
                    <PrimaryText isSemiBold>{item.date}</PrimaryText>
                    <PrimaryText isSemiBold>{item.api}</PrimaryText>
                    <PrimaryText isSemiBold>{item.error}</PrimaryText>
                  </View>
                );
              }}
              keyExtractor={(item, index) => index.toString()}
            />

            <PrimaryButton title="Clear Data" onPress={clearData} />
          </>
        ) : (
          <PrimaryText isCenter isSemiBold paddingTop={20}>
            No Data Found
          </PrimaryText>
        )}
      </View>
    </SafeView>
  );
};

export default ErrorLog;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  main: {
    flex: 1,
    padding: 16,
  },
  card: {
    borderWidth: 1.2,
    borderColor: colors.pri,
    padding: 8,
    borderRadius: 4,
    backgroundColor: colors.white,
    marginTop: 8,
  },
});
