import {Dimensions, ScrollView, StyleSheet} from 'react-native';
import React, {useEffect} from 'react';
import HomeProfile from '../../components/UI/HomeProfile';
import SafeView from '../../components/UI/SafeView';
import MenuItems from '../../constants/MenuItems.data';
import MenuItem from '../../components/UI/MenuItem';
import useMenu from './UseMenu';

import * as SqliteHelper from '../../utils/sqlite.utils';
import Loader from '../../components/UI/Loader';
import { colors } from '../../utils/theme';


const Menu = ({route, navigation}) => {
  const [
    onMenuPress,
    SessionData,
    isDataLoading,
    onDownloadDataPress,
    onFolderMenuPress,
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
      <ScrollView showsVerticalScrollIndicator={false} style={{marginBottom:48}}>
    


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
          menuData={{Title: 'Refresh Latest Data'  ,  Icon: require('../../assets/Icons/audit.png'),
          Module:"nc",}}
          onPressHandler={onDownloadDataPress}
        />
        <Loader
          loading={isDataLoading}
          loadingText={'Please wait your data is loading..'}
        />
      
      </ScrollView>
    </SafeView>
  );
};

export default Menu;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor:colors.black,

    


  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 25,
},
pdf: {
    flex:1,
    width:Dimensions.get('window').width,
    height:Dimensions.get('window').height,
}
});
