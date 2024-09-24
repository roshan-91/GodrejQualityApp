import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  View,
  Animated,
} from 'react-native';
import React, {useEffect, useRef} from 'react';
import HomeProfile from '../../components/UI/HomeProfile';
import SafeView from '../../components/UI/SafeView';
import MenuItems from '../../constants/MenuItems.data';
import MenuItem from '../../components/UI/MenuItem';
import useMenu from './UseMenu';

import * as SqliteHelper from '../../utils/sqlite.utils';
import Loader from '../../components/UI/Loader';
import {colors, commonStyles} from '../../utils/theme';

import PrimaryText from '../../components/UI/PrimaryText';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {RouteName} from '../../constants/RouteName';
import NetworkStatus from '../../components/UI/NetworkStatus';
import ForceUpdateModal from '../../components/UI/ForceUpdateModal';
import DeleteVerificationModal from '../../components/UI/Modals/DeleteVerificationModal';
import PrimaryButton from '../../components/UI/PrimaryButton';
import Styles from '../Login/Login.style';
import LinearGradient from 'react-native-linear-gradient';

const Menu = ({route, navigation}) => {
  const [
    onMenuPress,
    SessionData,
    isDataLoading,
    onDownloadDataPress,
    onFolderMenuPress,
    handleMasterData,
    deleteModal,
    setDeleteModal,
  ] = useMenu(route, navigation);

  const opacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const blink = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    blink.start();

    return () => blink.stop();
  }, [opacity]);

  return (
    <SafeView style={styles.root}>
      <HomeProfile navigation={navigation} SessionData={SessionData} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{marginBottom: 48}}>
        {MenuItems.map((menuItem, index) => {
          if (menuItem.Folder) {
            const jsxData = (
              <MenuItem
                navigation={navigation}
                key={menuItem.Id}
                menuData={menuItem}
                onPressHandler={() =>
                  onFolderMenuPress(menuItem.SubItems, menuItem.Title)
                }
              />
            );

            if (!menuItem?.Role) {
              return jsxData;
            }
            if (
              menuItem?.Role?.includes(SessionData.Category) &&
              menuItem?.EmployeeRole?.includes(SessionData.UserRole)
            ) {
              return jsxData;
            }
          } else {
            const jsxData = (
              <MenuItem
                navigation={navigation}
                key={menuItem.Id}
                menuData={menuItem}
                onPressHandler={() =>
                  onMenuPress(menuItem.SubItems, menuItem.Title)
                }
              />
            );

            if (!menuItem?.Role) {
              return jsxData;
            }
            if (
              menuItem?.Role?.includes(SessionData.Category) &&
              menuItem?.EmployeeRole?.includes(SessionData.UserRole)
            ) {
              return jsxData;
            }
          }
        })}

        <MenuItem
          navigation={navigation}
          menuData={{
            Title: 'Download Master data',
            Icon: require('../../assets/Icons/audit.png'),
            Module: 'wir',
          }}
          onPressHandler={handleMasterData}
        />

        <MenuItem
          navigation={navigation}
          menuData={{
            Title: 'Clear Mobile Data',
            Icon: require('../../assets/Icons/audit.png'),
            Module: 'nc',
          }}
          onPressHandler={() => setDeleteModal(true)}
        />
        <Loader
          loading={isDataLoading}
          loadingText={'Please wait your data is loading..'}
        />
        <TouchableOpacity
          onPress={() => navigation.navigate(RouteName.ViewSop)}
          style={[Styles.card1, commonStyles.shadowElevation_2]}>
          <ImageBackground
            source={require('../../assets/images/bg2.jpg')}
            style={Styles.bgImg}
            imageStyle={Styles.bgImg}>
            <LinearGradient
              colors={[
                'rgba(0, 0, 0, 0.9)', // Darker on the left side
                'rgba(0, 0, 0, 0.6)', // Gradual transition
                'rgba(0, 0, 0, 0.3)',
                'transparent',
              ]}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={Styles.gradientOverlay}
            />
            <View style={Styles.cardContent}>
              <View>
                <PrimaryText isWhite size_28 isBold paddingTop={4}>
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
              </View>
              <TouchableOpacity
                style={{
                  marginTop: 8,
                  backgroundColor: colors.btn,
                  width: 160,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 4,
                  marginBottom: 8,
                }}
                // onPress={handlePlayBook}
              >
                <Animated.View style={{opacity}}>
                  <PrimaryText
                    isWhite
                    size_12
                    isBold
                    paddingTop={8}
                    paddingBottom={8}>
                    Access NOW
                  </PrimaryText>
                </Animated.View>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </ScrollView>
      <View style={[styles.bottomCard, commonStyles.shadowElevation_5]}>
        <TouchableOpacity
          onPress={() => navigation.navigate(RouteName.DashBoard)}>
          <Image
            source={require('../../assets/images/me.png')}
            style={{width: 30, height: 30}}
          />
        </TouchableOpacity>
      </View>
      <DeleteVerificationModal
        isVisible={deleteModal}
        onNoPress={() => setDeleteModal(false)}
        onYesPress={onDownloadDataPress}
      />
    </SafeView>
  );
};

export default Menu;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.black,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 25,
  },
  pdf: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  bottomCard: {
    position: 'absolute',
    // height:40,
    backgroundColor: colors.white,
    bottom: 80,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    // width:72
    borderRadius: 8,
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
});
