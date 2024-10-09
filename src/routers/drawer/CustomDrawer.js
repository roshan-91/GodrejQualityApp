import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native'
import React from 'react'
import CommonCard from '../../screens/common/CommonCard'
import {colors} from '../../utils/theme'
import PrimaryText from '../../components/UI/PrimaryText'
import {RouteName} from '../../constants/RouteName'
import * as LocalStorage from '../../store/LocalStorage'
import {useDispatch, useSelector} from 'react-redux'
import {StackActions} from '@react-navigation/native'
import * as SqliteHelper from '../../utils/sqlite.utils'
import {sessionActions} from '../../store/session.store'
import {resetFilterState} from '../../store/filter.store'
import {LinearGradient} from 'react-native-linear-gradient'

const CustomDrawer = ({navigation}) => {
  const dispatch = useDispatch()
  const SessionData = useSelector(state => state.Session)
  console.log(SessionData)

  const handleLogout = async () => {
    dispatch(resetFilterState())
    dispatch(sessionActions.Logout())

    //  Remove From Local Storage
    await LocalStorage.clearAsyncStorage()

    //  Clear Sqlite Database
    await SqliteHelper.clearEntireDatabase()
    console.log('Sqlite Database Clear')

    //  Navigate Back To Login
    navigation.dispatch(StackActions.replace(RouteName.Auth))
  }
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.root}>
        <TouchableOpacity
          style={styles.main}
          onPress={() => {
            navigation.closeDrawer()
            navigation.navigate(RouteName.Profile)
          }}>
          <Image
            source={require('../../assets/images/profile.png')}
            style={styles.img}
          />

          <PrimaryText isBold paddingTop={8} isColor={colors.black}>
            {SessionData.UserName}
          </PrimaryText>
          <PrimaryText paddingTop={4} isSemiBold isColor={colors.pri}>
            {SessionData.LastLogOn}
          </PrimaryText>
          <PrimaryText size_12 isSemiBold isColor={colors.grayDark}>
            View Profile
          </PrimaryText>
        </TouchableOpacity>
        <View
          style={{
            flex: 1,

            justifyContent: 'space-between',
          }}>
          <View style={styles.home}>
            <CommonCard
              icon={require('../../assets/images/homed.png')}
              count={''}
              title={'Home'}
              onClick={() => {
                navigation.closeDrawer()
                navigation.navigate(RouteName.Menu)
              }}
            />
            <CommonCard
              icon={require('../../assets/images/me.png')}
              count={''}
              title={'Dashboard'}
              onClick={() => {
                navigation.closeDrawer()
                navigation.navigate(RouteName.DashBoard)
              }}
            />
            <CommonCard
              icon={require('../../assets/images/map.png')}
              count={''}
              title={'Tower Location'}
              onClick={() => {
                navigation.closeDrawer()
                navigation.navigate(RouteName.Map)
              }}
            />

            <CommonCard
              icon={require('../../assets/images/shutdown.png')}
              count={''}
              title={'Logout'}
              onClick={() => {
                handleLogout()
              }}
            />
          </View>

          {/* <View style={styles.bottomContainer}>
            <TouchableOpacity
              style={{
                height: 120,
                marginLeft: 12,

                marginRight: 8,
                marginBottom: 8,
                borderRadius: 8,
                overflow: 'hidden',
              }}>
              <ImageBackground
                source={require('../../assets/images/bg2.jpg')}
                imageStyle={{
                  objectFit: 'cover',
                  borderRadius: 8,
                  overflow: 'hidden',
                }}>
                <View style={{padding: 6}}>
                  <LinearGradient
                    colors={[
                      'rgba(0, 0, 0, 0.9)',
                      'rgba(0, 0, 0, 0.6)',
                      'rgba(0, 0, 0, 0.3)',
                      'transparent',
                    ]}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={styles.gradientOverlay}
                  />
                  <PrimaryText isWhite isSemiBold size_16>
                    Alchemy Playbook
                  </PrimaryText>
                  <PrimaryText
                    isWhite
                    size_12
                    isBold
                    paddingTop={12}
                    paddingBottom={8}>
                    The Quality Play Book- Your One Stop {'\n'} Access to CTQs,
                    Checklists & SOP videos.
                  </PrimaryText>

                  <TouchableOpacity
                    style={{
                      marginTop: 8,
                      backgroundColor: colors.btn,
                      width: 120,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: 4,
                      marginBottom: 8,
                      padding: 2,
                    }}
                    // onPress={handlePlayBook}
                  >
                    <PrimaryText size_12 isWhite>
                      {' '}
                      Click Here
                    </PrimaryText>
                  </TouchableOpacity>
                </View>
              </ImageBackground>
            </TouchableOpacity>

       
          </View> */}
          <View>
            <PrimaryText paddingLeft={12} isSemiBold isColor={colors.pri}>
              V2.2.2
            </PrimaryText>
            <PrimaryText paddingLeft={12} isSemiBold paddingBottom={12}>
              Powered By{' '}
              <PrimaryText isBold isColor={colors.pri}>
                GPL IT
              </PrimaryText>
            </PrimaryText>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default CustomDrawer

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  main: {
    paddingTop: 32,
    paddingLeft: 24,
    paddingBottom: 32,
  },
  home: {
    width: '100%',

    height: 70,
    borderTopWidth: 0.8,

    backgroundColor: colors.transparent,

    borderTopColor: colors.grayDark,
    paddingLeft: 12,
  },
  img: {width: 68, height: 68, borderRadius: 40},
  bottomContainer: {
    borderTopWidth: 1,
    paddingVertical: 8,
    borderTopColor: colors.gray,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
})
