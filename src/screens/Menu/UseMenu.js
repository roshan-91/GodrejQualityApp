import {BackHandler, Alert, Linking} from 'react-native'
import React, {useEffect, useState} from 'react'
import {useSelector} from 'react-redux'

import * as DownloaderService from '../../services/Downloader.service'
import * as SqliteHelper from './../../utils/sqlite.utils'
import {RouteName} from '../../constants/RouteName'
// import * as UploaderService from "../../services/Uploader.service";

export default function useMenu (route, navigation) {
  const SessionData = useSelector(state => state.Session)

  //   const { alreadyLoggedIn } = route.params;
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [loadingDataText, setLoadingDataText] = useState('')
  const [modalVisible, setModalVisible] = useState(false)
  const [modalData, setModalData]= useState([])

  const onMenuPress = (subItemsItems, menuTitle) => {
    // setModalVisible(true)
    // setModalData( {
    //   menuItems: subItemsItems,
    //   MenuTitle: menuTitle,
    // })
    navigation.navigate(RouteName.Submenu, {
      menuItems: subItemsItems,
      menuTitle: menuTitle,
    });
  }


  const onFolderMenuPress = (item, title) => {
    navigation.navigate('SubMenu2', {
      menuItems: item,
      MenuTitle: title,
    })
  }

  const onDownloadDataPress = () => {
    DownloadData()
  }

  const onResetPasswordPress = () => {
    Linking.openURL('https://quality.godrejproperties.com:8092/forgot-password')
  }

  const onUploadDataPress = async () => {
    setIsDataLoading(true)
    setLoadingDataText(`Uploading Required Data \n \n Please Wait...`)

    // await UploaderService.UploadAllRequiredData(SessionData);

    // await DownloaderService.DownloadWIRValidationData();

    setIsDataLoading(false)
    Alert.alert('Upload complete', 'Data Upload Process Completed.')
  }

  // const handleBackButton = () => {
  //   const stackLenght = navigation.getState().routes.length;
  //   if (stackLenght > 1) {
  //     return false;
  //   }
  //   Alert.alert(
  //     "Exit App",
  //     "Exiting the application?",
  //     [
  //       {
  //         text: "Cancel",
  //         onPress: () => console.log("Cancel Pressed"),
  //         style: "cancel",
  //       },
  //       {
  //         text: "OK",
  //         onPress: () => BackHandler.exitApp(),
  //       },
  //     ],
  //     {
  //       cancelable: false,
  //     }
  //   );
  //   return true;
  // };

  const DownloadData = async () => {
    setIsDataLoading(true)

    //  Clear Sqlite Database
    await SqliteHelper.clearEntireDatabase()
    console.log('Sqlite Database Clear')

    setLoadingDataText(`Downloading Required Data \n \n Please Wait...`)
    await DownloaderService.DownloadAllRequiredDetails()

    setIsDataLoading(false)
    // Alert.alert('Download complete', 'Data Download Process Completed.');
  }

  // useEffect(() => {
  //   BackHandler.addEventListener("hardwareBackPress", handleBackButton);

  //   async function callAsyncTasks() {
  //     await DownloadData();
  //   }

  //   //  If Newly Logged In Then Load The Details
  //   // if (alreadyLoggedIn === false) {
  //   //   //callAsyncTasks();
  //   // }

  //   return () => {
  //     BackHandler.removeEventListener("hardwareBackPress", handleBackButton);
  //   };
  // }, []);

  // useEffect(() => {
  //   Alert.alert(
  //     'Refresh Data',
  //     "Please choose 'Yes' to refresh our app's data for smoother performance and up-to-date content.",
  //     [
  //       {
  //         text: 'Yes',
  //         onPress: () => {
  //           onDownloadDataPress()
  //         },
  //       },
  //       {
  //         text: 'No',
  //         style: 'cancel',
  //       },
  //     ],
  //   )
  // }, [])

  return [
    onMenuPress,
    SessionData,
    isDataLoading,
    onDownloadDataPress,
    onFolderMenuPress,
  ]
}
