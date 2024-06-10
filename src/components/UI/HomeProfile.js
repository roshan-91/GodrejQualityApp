import {Image, StyleSheet, Text, View, TouchableOpacity} from 'react-native'
import React from 'react'
import PrimaryText from './PrimaryText'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import {colors} from '../../utils/theme'
import LinearGradient from 'react-native-linear-gradient';

const HomeProfile = ({navigation , SessionData}) => {

  return (
    <View style={styles.root}>
      <TouchableOpacity
        onPress={() => {
          navigation.openDrawer()
        }}
        style={styles.profile}>
        <View>
          <Image
            source={require('../../assets/images/profile.png')}
            style={styles.img}
          />
        </View>
        <View style={styles.nameCard}>
          <PrimaryText isBold size_16>
            Hello, {SessionData.UserName}
          </PrimaryText>
          <PrimaryText size_12 paddingTop={2}>
            Last Log In {SessionData.LastLogOn}
          </PrimaryText>
        </View>
      </TouchableOpacity>
      <View>
        <View style={styles.notification}>
          <MaterialIcons
            name='notifications-on'
            size={22}
            color={colors.black}
          />
        </View>
      </View>
      <LinearGradient
        colors={[colors.pri, colors.green, colors.info]}
        style={styles.gradientBorder}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
       
      />
    </View>
  )
}

export default HomeProfile

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',

    justifyContent: 'space-between',
    // width: '90%',
    alignSelf: 'center',

    paddingTop: 16,
    paddingBottom:16
  },
  img: {
    objectFit: 'contain',
    width: 44,
    height: 44,
    borderRadius: 36,
    marginLeft:20
  },
  notification: {
    backgroundColor: colors.lightPink,
    height: 44,
    width: 44,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    marginRight:20
  },
  profile: {
    flexDirection: 'row',

    alignItems: 'center',
    flex: 1,
  },
  nameCard: {
    marginLeft: 20,
  },
  gradientBorder: {
    position: 'absolute',
    left: -12,
    right: -12,
    bottom: 0,
    height: 4,
    marginTop:8,
    borderColor:colors.transparent
  },
})
