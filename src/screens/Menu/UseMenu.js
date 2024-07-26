import {BackHandler, Alert, Linking , Platform} from 'react-native'
import React, {useEffect, useState} from 'react'
import {useSelector} from 'react-redux'

import * as DownloaderService from '../../services/Downloader.service'
import * as SqliteHelper from './../../utils/sqlite.utils'
import {RouteName} from '../../constants/RouteName'
import * as AuthenticateServices from '../../services/authentication.service'
import { platformAndroid, platformIos } from '../../utils/theme'


export default function useMenu (route, navigation) {
  const SessionData = useSelector(state => state.Session)

  const [isDataLoading, setIsDataLoading] = useState(false)
  const [isVisible , setIsVisible]= useState(false)
  const [forceUpdate , setForceUpdate]= useState(false)
  



  const onYesPress = () => {
    if (Platform.OS === 'android') {
      Linking.openURL("http://play.google.com/store/apps/details?id=com.godrejproperties.quality")
       
    } else {
      Linking.openURL('https://apps.apple.com/in/app/godrej-quality/id6444148566')
    
     
    
    
       
    }
  };
  
  const onNoPress =()=>{
    setIsVisible(false)
  }


  const onMenuPress = (subItemsItems, menuTitle) => {
  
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

  

  const DownloadData = async () => {
    setIsDataLoading(true)


    await SqliteHelper.clearEntireDatabase()
    console.log('Sqlite Database Clear')

    setLoadingDataText(`Downloading Required Data \n \n Please Wait...`)
    await DownloaderService.DownloadAllRequiredDetails()

    setIsDataLoading(false)
   
  }

  useEffect(() => {
    const getInitialData = async () => {
      const operatingSystem = platformAndroid ? 1 : 2;
      const response = await AuthenticateServices.ForceUpdate(operatingSystem);

      if (response.success) {
        const appVersion = response?.data?.appVersion;
        if ((platformIos && appVersion !== '2.0.5') || (platformAndroid && appVersion !== '2.0.5')) {
          setIsVisible(true);
          setForceUpdate(response?.data?.isForceUpdate)
        }
      }
    };

    getInitialData();
  }, []);

  return [
    onMenuPress,
    SessionData,
    isDataLoading,
    onDownloadDataPress,
    onFolderMenuPress,
    isVisible , onYesPress , onNoPress , forceUpdate
  ]
}
