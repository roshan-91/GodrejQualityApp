import React, { useContext } from 'react';
import { GestureResponderEvent, StyleSheet, Image, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

// import Feather from 'react-native-vector-icons/Feather';


// const DefaultProfilePic = require('../../assets/images/profile_01.jpeg');

import { colors, commonStyles, customFont, sizeRatio } from '../../utils/theme';


// const AppIcon = require('../../assets/images/mahindra_logo.webp');

export default function AppHeader(props) {
  const { onToggleDrawerButton, screenTitle } = props;



  const refreshButtonHandler = async () => {

    console.log("refresh")
  }

  return (
    <View style={{ flexDirection: 'row', height: 50, width: '100%', backgroundColor: '#FFFFFF', alignItems: 'center', paddingStart: 12, paddingEnd: 16, elevation: 5 }}>
      <TouchableOpacity onPress={() => {
        onToggleDrawerButton()
      }}>
        {/* <Feather name="menu" size={20} color={colors.sec} /> */}
      </TouchableOpacity>
      <View style={{ marginStart: 12, flex: 1 }}>
        {/* <Image source={AppIcon} style={styles.appIcon} /> */}
        {/* <Text style={{ fontSize: 16, color: colors.sec, fontFamily: customFont.medium }}>{`${screenTitle}`}</Text> */}
      </View>
      <TouchableOpacity onPress={() => {
        refreshButtonHandler();
      }}>
        {/* <Feather name="refresh-ccw" size={20} color={colors.sec} /> */}
      </TouchableOpacity>
    </View>
  );
}

const AppIconSize = 50 * sizeRatio;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 0,
    backgroundColor: colors.white
  },

  menuButton: { padding: 12 },

  locationTitle: { color: '#cfcfcf', textAlign: 'center', fontWeight: '500' },

  headerTitleContainer: { flexDirection: 'row', alignItems: 'center' },

  headerTitle: { color: '#00AB90', fontFamily: 'Quicksand-Bold', fontSize: 16 },

  avatar: {
    height: 45,
    width: 45,
    backgroundColor: 'grey',
    borderRadius: 25,
    margin: 12,
  },

  avatarStyle: {
    height: 44,
    width: 44,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#ebebeb',
  },
  avatarContainer: {
    marginStart: 20,
    marginEnd: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appIcon: {
    width: 100,
    height: 45,
  },

});
