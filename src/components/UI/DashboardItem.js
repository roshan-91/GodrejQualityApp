import { StyleSheet, View, TouchableOpacity, Image, Dimensions } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import PrimaryText from './PrimaryText';
import { colors, commonStyles } from '../../utils/theme';
import * as SqliteHelper from '../../utils/sqlite.utils';

const DashboardItem = ({onPress, itemData, icon, style, navigation , isDataLoading }) => {
  const [pendingCount, setPendingCount] = useState(0);




  const getListCount = useCallback(() => {
    if (itemData.FunctionName !== undefined) {
      SqliteHelper.GetListCount(itemData.FunctionName).then(count => {
        if (count === false) {
          setPendingCount(0);
          return;
        }
        setPendingCount(count);
      });
    }
  }, [itemData.FunctionName]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getListCount();
    });
    getListCount();
    return unsubscribe;
  }, [navigation, isDataLoading, getListCount]);

  return (
    <TouchableOpacity onPress={onPress} style={[styles.card, commonStyles.shadowElevation_5, style]}>
      <View style={styles.img}>
        <Image source={icon} style={{ height: '100%', width: '100%' }} />
      </View>
      <PrimaryText isCenter size_10 paddingTop={4}>
        {itemData?.Title}
      </PrimaryText>
      <View style={styles.count}>
        <PrimaryText isCenter isColor={colors.error} size_12 isSemiBold>
          {pendingCount}
        </PrimaryText>
      </View>
    </TouchableOpacity>
  );
};

export default DashboardItem;

const styles = StyleSheet.create({
  card: {
   
  },
  img: {
    height: 18,
    width: 18,
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 8,
  },
  count: {
    position: 'absolute',
   
    backgroundColor: colors.grayLight,
    padding: 2,
    borderRadius: 4,
    top: -8,
    right:-8,
    width: 28,
  },
});
