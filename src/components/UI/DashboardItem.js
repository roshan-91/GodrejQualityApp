import { StyleSheet, View, TouchableOpacity, Image, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';
import PrimaryText from './PrimaryText';
import { colors, commonStyles } from '../../utils/theme';
import * as SqliteHelper from '../../utils/sqlite.utils';

const DashboardItem = ({onPress, itemData, icon, style, navigation }) => {
  const [pendingCount, setPendingCount] = useState(0);
// Adjusting the width to fit three items in a row with margin

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getListCount();
    });
    getListCount();
    return unsubscribe;
  }, [navigation]);

  const getListCount = () => {
    if (itemData.FunctionName !== undefined) {
      SqliteHelper.GetListCount(itemData.FunctionName).then(count => {
        if(count== false){
          setPendingCount(0)
          return
        }
        setPendingCount(count);
      });
    }
  };

  return (
    <TouchableOpacity onPress={onPress} style={[styles.card, commonStyles.shadowElevation_5, style]}>
      <View style={styles.img}>
        <Image source={icon} style={{ height: '100%', width: '100%' }} />
      </View>
      <PrimaryText isCenter size_10 paddingTop={4}>
        {itemData?.Title}
      </PrimaryText>
      <View style={styles.count}>
        <PrimaryText isCenter isWhite size_10 isSemiBold>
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
   
    backgroundColor: colors.btn,
    padding: 4,
    borderRadius: 4,
    top: -8,
    right:-8,
    width: 28,
  },
});
