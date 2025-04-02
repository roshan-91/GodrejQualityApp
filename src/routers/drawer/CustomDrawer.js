import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import React from 'react';
import CommonCard from '../../screens/common/CommonCard';
import {colors, platformAndroid} from '../../utils/theme';
import PrimaryText from '../../components/UI/PrimaryText';
import {RouteName} from '../../constants/RouteName';
import * as LocalStorage from '../../store/LocalStorage';
import {useDispatch, useSelector} from 'react-redux';
import {StackActions} from '@react-navigation/native';
import * as SqliteHelper from '../../utils/localStorage/sqlite.utils';
import {sessionActions} from '../../store/session.store';
import {resetFilterState} from '../../store/filter.store';
import {LinearGradient} from 'react-native-linear-gradient';
import {androidVersion} from '../../constants/Enums';
import {msalConfig} from '../../../msalConfig';
import PublicClientApplication from 'react-native-msal';
import {Dynatrace} from '@dynatrace/react-native-plugin';

const CustomDrawer = ({navigation}) => {
  const PCA = new PublicClientApplication(msalConfig);
  const dispatch = useDispatch();
  const SessionData = useSelector(state => state.Session);
  const logout = async () => {
    try {
      PCA.signOut;
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      if (platformAndroid) {
        await PCA.init();
        await logout();
      }
      Dynatrace.endSession();

      Dynatrace.endSession();

      dispatch(resetFilterState());
      dispatch(sessionActions.Logout());

      await LocalStorage.clearAsyncStorage();
      await SqliteHelper.clearEntireDatabase();
      console.log('SQLite database cleared successfully.');

      // Navigate back to the login screen
      navigation.dispatch(StackActions.replace(RouteName.Auth));
    } catch (error) {
      console.error('Error during logout process:', error);
    }
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.root}>
        <TouchableOpacity
          style={styles.main}
          onPress={() => {
            navigation.closeDrawer();
            navigation.navigate(RouteName.Profile);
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
                navigation.closeDrawer();
                navigation.navigate(RouteName.Menu);
              }}
            />
            <CommonCard
              icon={require('../../assets/images/me.png')}
              count={''}
              title={'Dashboard'}
              onClick={() => {
                navigation.closeDrawer();
                navigation.navigate(RouteName.DashBoard);
              }}
            />
            {SessionData.IsBetaUser && (
              <CommonCard
                icon={require('../../assets/images/dhruv.jpg')}
                count={''}
                title={'Ask Dhruv'}
                onClick={() => {
                  navigation.closeDrawer();
                  navigation.navigate(RouteName.ChatBotHome);
                }}
              />
            )}

            <CommonCard
              icon={require('../../assets/images/map.png')}
              count={''}
              title={'Tower Location'}
              onClick={() => {
                navigation.closeDrawer();
                navigation.navigate(RouteName.Map);
              }}
            />

            <CommonCard
              icon={require('../../assets/images/shutdown.png')}
              count={''}
              title={'Logout'}
              onClick={() => {
                handleLogout();
              }}
            />
          </View>

          <TouchableOpacity
            onLongPress={() => navigation.navigate(RouteName.errorLog)}
            delayLongPress={3000}>
            <PrimaryText paddingLeft={12} isSemiBold isColor={colors.pri}>
              {'v' + androidVersion}
            </PrimaryText>
            <PrimaryText paddingLeft={12} isSemiBold paddingBottom={12}>
              Powered By{' '}
              <PrimaryText isBold isColor={colors.pri}>
                GPL IT
              </PrimaryText>
            </PrimaryText>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CustomDrawer;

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
});
