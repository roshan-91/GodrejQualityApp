import {useDispatch, useSelector} from 'react-redux';
import {
  DashboardData,
  RejectedData,
  draftItems,
} from '../../constants/Dashboard.data';
import * as DownloaderService from '../../services/Downloader.service';
import * as DashboardService from '../../services/DashBoard.services';
import * as UploaderService from '../../services/Uploader.service';
import {useCallback, useEffect, useState} from 'react';
import * as SqliteHelper from '../../utils/localStorage/sqlite.utils';
import {GetData} from '../../store/LocalStorage';
import Enums from '../../constants/Enums';
import {updateDashboardState} from '../../store/dashboard.store';
import * as DashBoardHelper from '../../utils/dashBoard.utils';
import * as AsyncStorageStoreData from '../../store/LocalStorage';
import {AsyncStorageKeyName} from '../../constants/RouteName';
import {handleError} from '../../utils/flashMsg';
import * as AuthenticateServices from '../../services/authentication.service';
import {platformAndroid, platformIos} from '../../utils/theme';
import {Platform, Linking, Alert} from 'react-native';
import {Dynatrace} from '@dynatrace/react-native-plugin';
import * as AsyncStorageHelper from './../../store/LocalStorage';
import {Dynatrace} from '@dynatrace/react-native-plugin';

export const useDashboard = (route, navigation) => {
  const SessionData = useSelector(state => state.Session);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [dataList, setDataList] = useState([]);
  const [rejectedList, setRejectedList] = useState([]);
  const [draftList, setDraftList] = useState([]);
  const [render, setRender] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [forceUpdate, setForceUpdate] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);

  const OnlineDataCount = useSelector(state => state.DashBoardStore);

  const getCountForItem = async item => {
    if (item.FunctionName !== undefined) {
      const count = await SqliteHelper.GetListCount(item.FunctionName);

      return count;
    }
    return 0;
  };

  const getOnlineCountForItem = async item => {
    if (item.FunctionName !== undefined) {
      const count = await DashBoardHelper.GetCount(item.FunctionName);

      return count == undefined ? 0 : count;
    }
    return 0;
  };

  const fetchData = useCallback(async () => {
    try {
      setIsDataLoading(true);

      const filteredData = await Promise.all(
        DashboardData.filter(
          item =>
            item.Access.includes(SessionData.Category) &&
            item.EmployeeRole.includes(SessionData.UserRole),
        ).map(async item => {
          const count = await getOnlineCountForItem(item);

          return {
            ...item,
            count: count,
          };
        }),
      );

      setDataList(filteredData);

      const filteredRejectedData = await Promise.all(
        RejectedData.filter(
          item =>
            item.Access.includes(SessionData.Category) &&
            item.EmployeeRole.includes(SessionData.UserRole),
        ).map(async item => {
          const count = await getOnlineCountForItem(item);
          return {
            ...item,
            count: count,
          };
        }),
      );
      setRejectedList(filteredRejectedData);
      const filteredDraftData = await Promise.all(
        draftItems
          .filter(item => item.Access.includes(SessionData.Category))
          .map(async item => {
            let count = await getCountForItem(item);

            return {...item, count: count == false ? 0 : count};
          }),
      );

      setDraftList(filteredDraftData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsDataLoading(false);
    }
  }, [
    SessionData.Category,
    DashboardData,
    RejectedData,
    draftItems,
    OnlineDataCount,
  ]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchData);
    return () => {
      unsubscribe();
    };
  }, [navigation, fetchData]);

  useEffect(() => {
    fetchData();
  }, [render]);

  const syncAllData = async () => {
    setIsDataLoading(true);

    try {
      const sessionData = await GetData('session');
      const isContractor = sessionData.Category === Enums.USER_TYPE.CONTRACTOR;
      const userRole = sessionData.UserRole;

      await DashboardService.DashboardPendingTask();

      if (isContractor) {
        await DashboardService.DashboardRejectedTask();
      }

      const pendingResponse = await AsyncStorageStoreData.GetData(
        AsyncStorageKeyName.pending,
      );
      const rejectedResponse = await AsyncStorageStoreData.GetData(
        AsyncStorageKeyName.rejected,
      );

      const allowedRolesForDownload = {
        WIR: [
          Enums.EMPLOYEE_ROlE.USER_ADMIN,
          Enums.EMPLOYEE_ROlE.SUPER_ADMIN,
          Enums.EMPLOYEE_ROlE.CONTRACTOR_USER,
          Enums.EMPLOYEE_ROlE.GPL_PMC_USER,
          Enums.EMPLOYEE_ROlE.SQH,
          Enums.EMPLOYEE_ROlE.PM,
          Enums.EMPLOYEE_ROlE.HO_USER,
        ],
        NC: [
          Enums.EMPLOYEE_ROlE.USER_ADMIN,
          Enums.EMPLOYEE_ROlE.SUPER_ADMIN,
          Enums.EMPLOYEE_ROlE.CONTRACTOR_USER,
          Enums.EMPLOYEE_ROlE.GPL_PMC_USER,
          Enums.EMPLOYEE_ROlE.SQH,
          Enums.EMPLOYEE_ROlE.HO_USER,
        ],
        Audit: [
          Enums.EMPLOYEE_ROlE.USER_ADMIN,
          Enums.EMPLOYEE_ROlE.SUPER_ADMIN,
          Enums.EMPLOYEE_ROlE.CONTRACTOR_USER,
          Enums.EMPLOYEE_ROlE.GPL_PMC_USER,
          Enums.EMPLOYEE_ROlE.SQH,
          Enums.EMPLOYEE_ROlE.HO_USER,
        ],
        PMCheckFailed: [
          Enums.EMPLOYEE_ROlE.SUPER_ADMIN,
          Enums.EMPLOYEE_ROlE.USER_ADMIN,
          Enums.EMPLOYEE_ROlE.RO_USER,
          Enums.EMPLOYEE_ROlE.HO_USER,
          Enums.EMPLOYEE_ROlE.CONTRACTOR_USER,
          Enums.EMPLOYEE_ROlE.GPL_PMC_USER,
          Enums.EMPLOYEE_ROlE.PD,
          Enums.EMPLOYEE_ROlE.RH,
          Enums.EMPLOYEE_ROlE.ZCEO,
          Enums.EMPLOYEE_ROlE.ZQH,
          Enums.EMPLOYEE_ROlE.PM,
          Enums.EMPLOYEE_ROlE.SQH,
        ],
        Snag: [
          Enums.EMPLOYEE_ROlE.SUPER_ADMIN,
          Enums.EMPLOYEE_ROlE.USER_ADMIN,
          Enums.EMPLOYEE_ROlE.RO_USER,
          Enums.EMPLOYEE_ROlE.HO_USER,
          Enums.EMPLOYEE_ROlE.CONTRACTOR_USER,
          Enums.EMPLOYEE_ROlE.GPL_PMC_USER,
          Enums.EMPLOYEE_ROlE.ZQH,
          Enums.EMPLOYEE_ROlE.PM,
          Enums.EMPLOYEE_ROlE.SQH,
        ],
      };

      const downloadCommonData = async () => {
        if (allowedRolesForDownload.WIR.includes(userRole)) {
          await DownloaderService.DownloadWIRData();
        }
        if (allowedRolesForDownload.NC.includes(userRole)) {
          await DownloaderService.DownloadNCData();
        }
        if (allowedRolesForDownload.Audit.includes(userRole)) {
          await DownloaderService.DownloadAuditData();
        }
        if (allowedRolesForDownload.PMCheckFailed.includes(userRole)) {
          await DownloaderService.DownloadPMCheckFailedData();
        }
      };

      if (allowedRolesForDownload.Snag.includes(userRole)) {
        if (
          (pendingResponse?.snagPending ?? 0) > 1000 ||
          (rejectedResponse?.snagReject ?? 0) > 1000
        ) {
          await downloadCommonData();
          handleError(
            'Error',
            'The snag data count exceeds 1000. Please download the data manually.',
          );
        } else {
          await downloadCommonData();
          await DownloaderService.DownloadSnaggingData();
        }
      }

      setRender(prevRender => !prevRender);
    } catch (error) {
      console.error('Error syncing data:', error);
    } finally {
      setIsDataLoading(false);
    }
  };

  const uploadDraftData = async () => {
    try {
      setIsDataLoading(true);

      await UploaderService.UploadTestRepo(SessionData);
      await UploaderService.UploadNCData(SessionData);
      await UploaderService.UploadWIRData(SessionData);
      await UploaderService.UploadAuditData(SessionData);
      await UploaderService.UploadSnaggingData(SessionData);
      await UploaderService.UploadPMCheckData(SessionData);
      await UploaderService.UploadCCCheckData(SessionData);
      await UploaderService.UploadPDCheckData(SessionData);
      await UploaderService.UploadRHCheckData(SessionData);
      await UploaderService.UploadZCEOCheckData(SessionData);
      await UploaderService.UploadArchitectQHourData(SessionData);
      await UploaderService.UploadOHCheckData(SessionData);
      await UploaderService.UploadCHCheckData(SessionData);
      await UploaderService.UploadPMCheckFailedData(SessionData);
      await UploaderService.UploadGeoFenceData(SessionData);
      const sessionData = await GetData('session');
      const isContractor = sessionData.Category === Enums.USER_TYPE.CONTRACTOR;
      await DashboardService.DashboardPendingTask();
      if (isContractor) {
        await DashboardService.DashboardRejectedTask();
      }
      setRender(!render);
    } catch (error) {
      console.error('Error uploading draft data:', error);
    } finally {
      setIsDataLoading(false);
    }
  };

  const onYesPress = () => {
    if (Platform.OS === 'android') {
      Linking.openURL(
        'http://play.google.com/store/apps/details?id=com.godrejproperties.quality',
      );
    } else {
      let openUrl = 'https://apps.apple.com/us/app/godrej-quality/id6444148566';
      Linking.openURL(openUrl);
    }
  };
  const handleMasterData = async () => {
    try {
      setIsDataLoading(true);

      await DownloaderService.DownloadAllRequiredDetails();

      setIsDataLoading(false);
    } catch (e) {
      console.log('error log  ', e);
      setIsDataLoading(false);
    }
  };

  const handleYesDeleteModal = async () => {
    setIsDataLoading(true);
    setDeleteModal(false);
    await SqliteHelper.clearEntireDatabase();
    console.log('Sqlite Database Clear');
    await AsyncStorageHelper.RemoveData(AsyncStorageKeyName.pending);
    await AsyncStorageHelper.RemoveData(AsyncStorageKeyName.rejected);
    setRender(!render);
    setIsDataLoading(false);
  };

  const onNoPress = () => {
    setIsVisible(false);
  };

  const onPress = itemData => {
    if (itemData?.Path?.length > 1) {
      let typeDetails = 0;
      if (itemData?.AdditionalData) {
        typeDetails = itemData.AdditionalData;
      }
      navigation.navigate(itemData.Path, {
        type: typeDetails,
        title: itemData.Title,
      });
    }
  };

  useEffect(() => {
    const getInitialData = async () => {
      try {
        const operatingSystem = platformAndroid ? 1 : 2;
        const response = await AuthenticateServices.ForceUpdate(
          operatingSystem,
        );

        Dynatrace.identifyUser(
          SessionData?.UserId + ' ' + SessionData?.EmailAddress,
        );

        if (response?.success) {
          const appVersion = response?.data?.appVersion;
          if (
            (platformIos && appVersion !== '3.0.8') ||
            (platformAndroid && appVersion !== '3.0.8')
          ) {
            setIsVisible(true);
            setForceUpdate(response?.data?.isForceUpdate);
          }
        }

        await SqliteHelper.InitializeDatabase();
        await SqliteHelper.updateVersionInMobileDB(1);
      } catch (error) {
        console.error('Error in getInitialData:', error);
      }
    };

    getInitialData();
  }, []);

  // Return necessary data and functions from the hook
  return [
    dataList,
    SessionData,
    onPress,
    syncAllData,
    isDataLoading,
    dataList,
    rejectedList,
    draftList,
    uploadDraftData,
    isVisible,
    onYesPress,
    onNoPress,
    forceUpdate,
    deleteModal,
    setDeleteModal,
    handleYesDeleteModal,
    handleMasterData,
  ];
};
