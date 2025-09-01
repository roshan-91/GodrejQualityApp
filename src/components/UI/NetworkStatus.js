import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import SafeView from './SafeView';
import PrimaryText from './PrimaryText';
import {colors} from '../../utils/theme';

const NetworkStatus = ({style}) => {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <View
      style={[
        styles.container,
        style,
        {backgroundColor: isConnected ? colors.green : colors.error},
      ]}>
      {isConnected ? (
        <PrimaryText isSemiBold isWhite size_10>
          Connected
        </PrimaryText>
      ) : (
        <PrimaryText isSemiBold isWhite size_10>
          Disconnected
        </PrimaryText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  connected: {
    backgroundColor: 'green',

    borderRadius: 8,
    alignItems: 'center',
  },
  disconnected: {
    backgroundColor: 'red',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  status: {
    color: '#fff',
    fontSize: 20,
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#fff',

    borderRadius: 5,
    marginTop: 10,
  },
  buttonText: {
    fontSize: 16,
    color: 'red',
  },
  retryCount: {
    marginTop: 20,
    fontSize: 16,
  },
});

export default NetworkStatus;
