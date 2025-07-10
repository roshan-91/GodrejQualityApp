import {Image, StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
import PrimaryText from './PrimaryText';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {colors, fullWidth} from '../../utils/theme';
import LinearGradient from 'react-native-linear-gradient';
import NetworkStatus from './NetworkStatus';
import {useNavigation} from '@react-navigation/native';

const HomeProfile = ({SessionData, disabled = false}) => {
  const navigation = useNavigation();
  return (
    <View style={styles.root}>
      <View style={styles.profileContainer}>
        <TouchableOpacity
          disabled={disabled}
          onPress={() => {
            navigation.openDrawer();
          }}
          style={styles.profile}>
          <Image
            source={require('../../assets/images/menub.png')}
            style={styles.img}
          />

          <View style={styles.nameCard}>
            <PrimaryText isBold size_16>
              Hello, <Text style={styles.userName}>{SessionData.UserName}</Text>
            </PrimaryText>
          </View>
        </TouchableOpacity>

        {/* <View>
          <View style={styles.notification}>
            <MaterialIcons
              name='notifications-on'
              size={22}
              color={colors.black}
            />
          </View>
        </View> */}
      </View>

      <View style={{position: 'absolute', bottom: 0, right: 0}}>
        <NetworkStatus style={styles.networkStatus} />
      </View>

      <View style={styles.colorBlocksContainer}>
        <View style={styles.colorBlockBlack} />
        <View style={styles.colorBlockWhite} />
        <View style={styles.colorBlockGrey} />
      </View>
    </View>
  );
};

export default HomeProfile;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingTop: 16,

    minHeight: 72,
    // maxHeight: 72,
    justifyContent: 'center',
  },
  profileContainer: {
    flex: 1,

    justifyContent: 'center',
  },

  notification: {
    backgroundColor: colors.lightPink,
    height: 44,
    width: 44,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    marginRight: 20,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nameCard: {
    marginLeft: 20,
  },
  colorBlocksContainer: {
    flexDirection: 'row',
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

    padding: 4,
    borderRadius: 4,
  },
  img: {
    height: 22,
    width: 22,
    marginLeft: 12,
    objectFit: 'contain',
  },
  userName: {
    textTransform: 'uppercase',
  },
});
