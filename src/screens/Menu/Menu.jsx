import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  View,
  Animated,
  FlatList,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import HomeProfile from '../../components/UI/HomeProfile';
import SafeView from '../../components/UI/SafeView';
import MenuItems from '../../constants/MenuItems.data';
import MenuItem from '../../components/UI/MenuItem';
import useMenu from './UseMenu';

import * as SqliteHelper from '../../utils/localStorage/sqlite.utils';
import Loader from '../../components/UI/Loader';
import {colors, commonStyles, fullWidth} from '../../utils/theme';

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
import AlcheymyBook from '../../components/UI/AlchymyBook';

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

  const [currentIndex, setCurrentIndex] = useState(0);

  // Handle pagination
  const handleScroll = event => {
    const pageIndex = Math.round(event.nativeEvent.contentOffset.x / fullWidth);
    setCurrentIndex(pageIndex);
  };
  const datas = [
    {
      id: 1,
      header: 'Ask Dhruv',
      firstLine: 'Your GenAI chatbot for 90+.',
      secondLine: 'Quality SOPs with instant answers!',
      btnName: 'Access Now',
      img: require('../../assets/images/dhr.jpg'),
      routeName: RouteName.ChatBotHome,
    },
    {
      id: 2,
      header: 'Alchemy Qbook',
      firstLine: 'Your One Stop Access to ',
      secondLine: 'CTQs, Checklists & SOP videos.',
      btnName: 'Access Now',
      img: require('../../assets/images/bg2.jpg'),
      routeName: RouteName.ViewSop,
    },
  ];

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
        {/* <AlcheymyBook navigation={navigation} /> */}
        <View>
          <FlatList
            data={datas}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => {
              return (
                <View style={{width: fullWidth}}>
                  <AlcheymyBook navigation={navigation} item={item} />
                </View>
              );
            }}
            onMomentumScrollEnd={handleScroll}
          />
        </View>

        <View style={styles.paginationContainer}>
          {datas.map((_, index) => (
            <TouchableOpacity key={index} style={styles.dotContainer}>
              <View
                style={[
                  styles.dot,
                  index === currentIndex
                    ? styles.activeDot
                    : styles.inactiveDot,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>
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
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  dotContainer: {
    marginHorizontal: 5,
  },
  dot: {
    width: 20,
    height: 2.6,
    borderRadius: 4,
  },
  activeDot: {
    backgroundColor: colors.pri,
  },
  inactiveDot: {
    backgroundColor: colors.gray,
  },
});
