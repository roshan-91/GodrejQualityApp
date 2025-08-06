import React from 'react';
import {View, TouchableOpacity, StyleSheet, Platform} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {StackActions, useNavigation} from '@react-navigation/native';

import {colors} from '../../utils/theme';
import PrimaryText from './PrimaryText';
import {useSelector} from 'react-redux';
import NetworkStatus from './NetworkStatus';

const Header = ({
  title,
  refreshBtn = false,
  onTapRefresh,
  onTapFilter,
  historyBtn,
  onTapHistory,
  refreshScreen,
}) => {
  const navigation = useNavigation();

  const defaultValues = useSelector(state => state.FilterStore);

  const handleBack = () => {
    const popAction = StackActions.pop(0);
    navigation.dispatch(popAction);

    navigation.goBack();
  };

  return (
    <View style={styles.root}>
      <View
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',

          flexDirection: 'row',
        }}>
        <TouchableOpacity
          onPress={handleBack}
          style={styles.backButtonContainer}>
          <Ionicons name="chevron-back" size={20} color={colors.black} />
          <PrimaryText isBold style={styles.titleText}>
            {title}
          </PrimaryText>
        </TouchableOpacity>
        {refreshBtn && (
          <View style={styles.refreshContainer}>
            <TouchableOpacity style={styles.refreshCard} onPress={onTapFilter}>
              <Ionicons
                name="filter"
                size={20}
                color={defaultValues.FilterStatus ? colors.pri : colors.black}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.refreshCard} onPress={onTapRefresh}>
              <MaterialIcons name="refresh" size={22} color={colors.black} />
            </TouchableOpacity>
          </View>
        )}
        {historyBtn && (
          <TouchableOpacity style={styles.refreshCard} onPress={onTapHistory}>
            <MaterialIcons name="history" size={22} color={colors.black} />
          </TouchableOpacity>
        )}
      </View>
      <NetworkStatus style={styles.networkStatus} />
      <View style={styles.colorBlocksContainer}>
        <View style={styles.colorBlockBlack} />
        <View style={styles.colorBlockWhite} />
        <View style={styles.colorBlockGrey} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.bg,
    minHeight: 60,
    paddingTop: 28,

    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 2,
    shadowOpacity: 0.1,
    elevation: 2,
    justifyContent: 'space-between',
  },
  backButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
  },
  titleText: {
    fontSize: 14,
    marginLeft: 20,
  },
  refreshContainer: {
    flexDirection: 'row',
  },
  refreshCard: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  colorBlocksContainer: {
    flexDirection: 'row', // Arrange children in a row
    height: 4,
  },
  colorBlockBlack: {
    backgroundColor: colors.pri,
    flex: 1,
  },
  colorBlockWhite: {
    backgroundColor: colors.green,
    flex: 1,
  },
  colorBlockGrey: {
    backgroundColor: colors.info,
    flex: 1,
  },
  networkStatus: {
    justifyContent: 'center',
    // flex:1,
    alignSelf: 'flex-end',

    padding: 2,
    borderRadius: 4,
  },
});

export default Header;
