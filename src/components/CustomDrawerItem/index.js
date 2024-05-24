import React from 'react';
import { Text, TouchableOpacity, StyleSheet, View } from 'react-native';

import { colors, customFont } from '../../utils/theme';
// import Icon, { IconIProps } from '../Icon';

// interface IProps extends TouchableOpacityProps {
//   title: String;
//   icon: IconIProps;
// }

export default function CustomDrawerItem(props) {
  const { title, icon, titleStyle, ...touchableProps } = props;
  return (
    <TouchableOpacity style={styles.container} {...touchableProps}>
      {/* <View style={styles.icon}>
        {icon}
      </View> */}
      <View style={{ width: '100%' }}>
        <Text style={[styles.title, titleStyle]}>{title}</Text>
        <View style={{ backgroundColor: '#ebebeb', height: 1, width: '100%', marginTop: 12 }} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16
  },
  icon: {
    minWidth: 72,
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: colors.sec,
    fontFamily: customFont.medium
  },
});
