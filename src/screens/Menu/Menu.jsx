import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import React, {useEffect} from 'react';
import HomeProfile from '../../components/UI/HomeProfile';
import SafeView from '../../components/UI/SafeView';
import MenuItems from '../../constants/MenuItems.data';
import MenuItem from '../../components/UI/MenuItem';
import useMenu from './UseMenu';

import * as SqliteHelper from '../../utils/sqlite.utils';
import Loader from '../../components/UI/Loader';
import PrimaryButton from '../../components/UI/PrimaryButton';
import {
  requestCameraPermission,
  requestLocationPermission,
  requestStoragePermission,
} from '../../utils/permissions';
import ReactNativeBlobUtil from 'react-native-blob-util'
import Share from 'react-native-share';

const Menu = ({route, navigation}) => {
  const [
    onMenuPress,
    SessionData,
    isDataLoading,
    onDownloadDataPress,
    onUploadDataPress,
    loadingDataText,
    onResetPasswordPress,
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

  const fileUrl = 'https://api.printnode.com/static/test/pdf/multipage.pdf';
  const fileName= 'san'
   
    const downloadFile = () => {
      const source = "https://www.africau.edu/images/default/sample.pdf";
      let dirs = ReactNativeBlobUtil.fs.dirs;
      ReactNativeBlobUtil.config({
        fileCache: true,
        appendExt: 'pdf',
        path: `${dirs.DocumentDir}/${fileName}`,
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          title: fileName,
          description: 'File downloaded by download manager.',
          mime: 'application/pdf',
        },
      })
        .fetch('GET', fileUrl)
        .then((res) => {
          // in iOS, we want to save our files by opening up the saveToFiles bottom sheet action.
          // whereas in android, the download manager is handling the download for us.
          if (Platform.OS === 'ios') {
            const filePath = res.path();
            let options = {
              type: 'application/pdf',
              url: filePath,
              saveToFiles: true,
            };
            Share.open(options)
              .then((resp) => console.log(resp))
              .catch((err) => console.log(err));
          }
        })
        .catch((err) => console.log('BLOB ERROR -> ', err));
    };

  return (
    <SafeView style={styles.root}>
      <HomeProfile navigation={navigation} SessionData={SessionData} />
      <ScrollView>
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
          menuData={{Title: 'Refresh Latest Data'}}
          onPressHandler={onDownloadDataPress}
        />
        <Loader
          loading={isDataLoading}
          loadingText={'Please wait your data is loading..'}
        />
        <PrimaryButton title="igm" onPress={downloadFile} />
      </ScrollView>
    </SafeView>
  );
};

export default Menu;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
