import {BackHandler, Alert} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {useSelector} from 'react-redux';

import * as DownloaderService from '../../services/Downloader.service';
import * as UploaderService from '../../services/Uploader.service';
import {handleError} from '../../utils/flashMsg';
import * as SqliteHelper from '../../utils/localStorage/sqlite.utils';
import {RouteName} from '../../constants/RouteName';

export default function useSubMenu(route, navigation) {
  const SessionData = useSelector(state => state.Session);

  const {menuItems, menuTitle} = route.params;

  const [isDataLoading, setIsDataLoading] = useState(false);
  const [loadingDataText, setLoadingDataText] = useState('');
  const [formValues, setFormValues] = useState({
    startD: '',
    endD: '',
  });

  const [dateValidationModal, setDateValidationModal] = useState(false);
  const onMenuPress = itemData => {
    if (itemData?.Path?.length > 1) {
      let typeDetails = 0;
      if (itemData?.AdditionalData) {
        typeDetails = itemData.AdditionalData;
      }

      if (itemData?.IsFunction) {
        FunctionCallHelper(itemData.Path);
        return;
      }

      navigation.navigate(itemData.Path, {
        type: typeDetails,
        title: itemData.Title,
      });
    }
  };
  const handleDate = e => {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        startD: e,
      };
    });
  };
  const handleEndDates = e => {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        endD: e,
      };
    });
  };

  const handleClear = () => {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        endD: '',
        startD: '',
      };
    });
  };

  const handleDownLoadSnag = async () => {
    if (!formValues?.startD || !formValues?.endD) {
      Alert.alert(
        'Error',
        'Both start date and end date fields are required. Please enter the dates.',
      );
      return;
    }
    setDateValidationModal(false);

    setIsDataLoading(true);
    // setLoadingDataText(`Downloading Required Data \n \n Please Wait...`)
    await DownloaderService.DownloadSnaggingData(
      formValues?.startD,
      formValues?.endD,
    );

    setIsDataLoading(false);
    Alert.alert('Download complete', 'Data Download Process Completed.');
  };

  const FunctionCallHelper = async functionName => {
    if (functionName.includes('Upload')) {
      if (functionName.includes('UploadStrRepoData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadStrRepoData(SessionData);
        setIsDataLoading(false);
        Alert.alert('Upload complete', 'Data Upload Process Completed.');
      }
      if (functionName.includes('UploadTestRepoData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadTestRepo(SessionData);
        setIsDataLoading(false);
        Alert.alert('Upload complete', 'Data Upload Process Completed.');
      }
      if (functionName.includes('UploadNCData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadNCData(SessionData);
        setIsDataLoading(false);
        Alert.alert('Upload complete', 'Data Upload Process Completed.');
      }
      if (functionName.includes('UploadWIRData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadWIRData(SessionData);

        setIsDataLoading(false);
        Alert.alert('Upload complete', 'Data Upload Process Completed.');
      }
      if (functionName.includes('UploadAuditData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadAuditData(SessionData);

        setIsDataLoading(false);
        Alert.alert(
          'Upload Complete',
          'Data upload process is completed. Please check the draft checklist to verify if all items were successfully uploaded.',
          [
            {
              text: 'View Draft Checklist',
              onPress: () => {
                console.log('Navigating to Draft Checklist');
                navigation.navigate(RouteName.AuditDraftCheckList);
              },
            },
            {
              text: 'OK',
              onPress: () => console.log('Alert closed'),
            },
          ],
        );
      }
      if (functionName.includes('UploadSnaggingData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadSnaggingData(SessionData);
        setIsDataLoading(false);
        Alert.alert('Upload complete', 'Data Upload Process Completed.');
      }
      if (functionName.includes('UploadPMCheckData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadPMCheckData(SessionData);
        setIsDataLoading(false);
        Alert.alert(
          'Upload complete PM Check',
          'Data Upload Process Completed.',
        );
      }

      if (functionName.includes('UploadCCCheckData')) {
        setIsDataLoading(true);
        setLoadingDataText(
          `Uploading Required Data CC Check \n \n Please Wait...`,
        );
        await UploaderService.UploadCCCheckData(SessionData);
        setIsDataLoading(false);
        Alert.alert(
          'Upload complete',
          'CC Check Data Upload Process Completed.',
        );
      }
      if (functionName.includes('UploadPDCheckData')) {
        setIsDataLoading(true);
        setLoadingDataText(
          `Uploading Required Data PD Check \n \n Please Wait...`,
        );
        await UploaderService.UploadPDCheckData(SessionData);
        setIsDataLoading(false);
        Alert.alert(
          'Upload complete',
          'PD Check Data Upload Process Completed.',
        );
      }

      if (functionName.includes('UploadRHCheckData')) {
        setIsDataLoading(true);
        setLoadingDataText(
          `Uploading Required Data RH Check \n \n Please Wait...`,
        );
        await UploaderService.UploadRHCheckData(SessionData);
        setIsDataLoading(false);
        Alert.alert(
          'Upload complete',
          'RH Check Data Upload Process Completed.',
        );
      }
      if (functionName.includes('UploadZCEOCheckData')) {
        setIsDataLoading(true);
        setLoadingDataText(
          `Uploading Required Data ZCEO Check \n \n Please Wait...`,
        );
        await UploaderService.UploadZCEOCheckData(SessionData);
        setIsDataLoading(false);
        Alert.alert(
          'Upload complete',
          'ZCEO Check Data Upload Process Completed.',
        );
      }

      if (functionName.includes('UploadArchitectQHourData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadArchitectQHourData(SessionData);
        setIsDataLoading(false);
        Alert.alert('Upload complete', 'Data Upload Process Completed.');
      }
      if (functionName.includes('UploadOHCheckData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadOHCheckData(SessionData);
        setIsDataLoading(false);
        Alert.alert('Upload complete', 'Data Upload Process Completed.');
      }
      if (functionName.includes('UploadCHCheckData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadCHCheckData(SessionData);
        setIsDataLoading(false);
        Alert.alert('Upload complete', 'Data Upload Process Completed.');
      }
      if (functionName.includes('UploadPMCheckFailedData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadPMCheckFailedData(SessionData);
        setIsDataLoading(false);
        Alert.alert('Upload complete', 'Data Upload Process Completed.');
      }
      if (functionName.includes('UploadGeoFenceData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Uploading Required Data \n \n Please Wait...`);
        await UploaderService.UploadGeoFenceData(SessionData);
        setIsDataLoading(false);
        Alert.alert(
          'Upload complete',
          'Data Upload Geo Fence Process Completed.',
        );
      }
    }

    if (functionName.includes('DownloadTestRepoData')) {
      setIsDataLoading(true);
      setLoadingDataText(`Downloading Required Data \n \n Please Wait...`);

      await DownloaderService.DownloadTestRepoData();

      setIsDataLoading(false);
      Alert.alert('Download complete', 'Data Download Process Completed.');
    }

    if (functionName.includes('DownloadStruRepoData')) {
      setIsDataLoading(true);
      setLoadingDataText(`Downloading Required Data \n \n Please Wait...`);

      await DownloaderService.DownloadStruRepoData();

      setIsDataLoading(false);
      Alert.alert('Download complete', 'Data Download Process Completed.');
    }
    if (functionName.includes('Download')) {
      if (functionName.includes('DownloadNCData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Downloading Required Data \n \n Please Wait...`);
        await DownloaderService.DownloadNCData();
        setIsDataLoading(false);
        Alert.alert('Download complete', 'Data Download Process Completed.');
      }
      if (functionName.includes('DownloadWIRData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Downloading Required Data \n \n Please Wait...`);
        await DownloaderService.DownloadWIRData();

        setIsDataLoading(false);
        Alert.alert('Download complete', 'Data Download Process Completed.');
      }
      if (functionName.includes('DownloadAuditData')) {
        setIsDataLoading(true);

        setLoadingDataText(`Downloading Required Data \n \n Please Wait...`);
        await DownloaderService.DownloadAuditData();
        setIsDataLoading(false);
        Alert.alert('Download complete', 'Data Download Process Completed.');
      }
      if (functionName.includes('DownloadSnaggingData')) {
        setDateValidationModal(true);
        // // setDateValidationModal(false)
        // setIsDataLoading(true)
        // setLoadingDataText(`Downloading Required Data \n \n Please Wait...`)
        // await DownloaderService.DownloadSnaggingData(formValues?.startD , formValues?.endD)
        // await DownloaderService.DownloadSnaggingData()
        // setIsDataLoading(false)
        // Alert.alert('Download complete', 'Data Download Process Completed.')
      }
      if (functionName.includes('DownloadQHourNCData')) {
        setIsDataLoading(true);
        setLoadingDataText(`Downloading Required Data \n \n Please Wait...`);
        await DownloaderService.DownloadPMCheckFailedData();
        setIsDataLoading(false);
        Alert.alert('Download complete', 'Data Download Process Completed.');
      }
    }
  };

  return [
    onMenuPress,
    menuItems,
    SessionData,
    isDataLoading,
    loadingDataText,
    menuTitle,
    setIsDataLoading,
    handleDate,
    formValues,
    handleEndDates,
    dateValidationModal,
    setDateValidationModal,
    handleDownLoadSnag,
    handleClear,
  ];
}
