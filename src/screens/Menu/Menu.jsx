import {Dimensions, Image, ScrollView, StyleSheet, View} from 'react-native';
import React, {useEffect} from 'react';
import HomeProfile from '../../components/UI/HomeProfile';
import SafeView from '../../components/UI/SafeView';
import MenuItems from '../../constants/MenuItems.data';
import MenuItem from '../../components/UI/MenuItem';
import useMenu from './UseMenu';

import * as SqliteHelper from '../../utils/sqlite.utils';
import Loader from '../../components/UI/Loader';
import {colors} from '../../utils/theme';

import PrimaryText from '../../components/UI/PrimaryText';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {RouteName} from '../../constants/RouteName';
import NetworkStatus from '../../components/UI/NetworkStatus';
import ForceUpdateModal from '../../components/UI/ForceUpdateModal';

const Menu = ({route, navigation}) => {
  const [
    onMenuPress,
    SessionData, 
    isDataLoading,
    onDownloadDataPress, 
    onFolderMenuPress,
    isVisible , onYesPress , onNoPress,forceUpdate
  ] = useMenu(route, navigation);

  useEffect(() => {
    const prepare = async () => {
      await SqliteHelper.InitializeDatabase();

      // Artificially delay for two seconds to simulate a slow loading experience.
      await new Promise(resolve => setTimeout(resolve, 500));
    };

    prepare();
  });

  return (
    <SafeView style={styles.root}>
      <HomeProfile navigation={navigation} SessionData={SessionData} />
      {/* <ForceUpdateModal isVisible={isVisible} onYesPress={onYesPress} onNoPress={onNoPress} forceUpdate={forceUpdate}/> */}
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
            Title: 'Refresh Latest Data',
            Icon: require('../../assets/Icons/audit.png'),
            Module: 'nc',
          }}
          onPressHandler={onDownloadDataPress}
        />
        <Loader
          loading={isDataLoading}
          loadingText={'Please wait your data is loading..'}
        />
      </ScrollView>
      {/* <View style={styles.bottomCard}>
      
       <TouchableOpacity onPress={()=>navigation.navigate(RouteName.DashBoard)}>
       <MaterialIcons  name='dashboard' size={28} color ="#AFEEEE"/>
       </TouchableOpacity>
      </View> */}


      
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
    backgroundColor: '#aaa',
    bottom: 80,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
    // width:72
    borderRadius: 8,
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
});
