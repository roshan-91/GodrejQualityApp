import {useEffect, useState} from 'react';
import Enums from '../../../constants/Enums';
import {RouteName} from '../../../constants/RouteName';
import * as LidarNcServices from '../../../services/LidarNc.services';
import {handleError, handleSuccess} from '../../../utils/flashMsg';
import {Alert} from 'react-native';

export const useLidarNcList = (route, navigation) => {
  const type = route.params.type;

  const [ncDataList, setNcDataList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const onEditPress = () => {};
  const onDeletePress = () => {};

  const onAddRemarksPress = () => {};

  const handleNotValidNc = async item => {
    try {
      const res = await LidarNcServices.gplVerifyLidarNc(item, false);

      if (res.success) {
        handleSuccess('Success', 'The Lidar NC has been successfully ignored.');
        getInitialComboSuggestions();
      } else {
        handleError(
          'Error',
          res.errorMessage || 'Failed to ignore Lidar NC. Please try again.',
        );
      }
    } catch (error) {
      console.error('handleNotValidNc Error:', error);
      handleError(
        'Error',
        error.message.toString() ||
          'Something went wrong while ignoring the Lidar NC.',
      );
    }
  };

  const handleValidationOfNc = (item, types) => {
    if (types === 1) {
      navigation.navigate(RouteName.LidarNcNew, {
        item,
        type,
      });
    } else {
      Alert.alert(
        'Confirm Action',
        'Are you sure you want to proceed?',
        [
          {
            text: 'No',
            style: 'cancel',
          },
          {
            text: 'Yes',
            onPress: () => {
              handleNotValidNc(item);
            },
          },
        ],
        {cancelable: false},
      );
    }
  };

  // Caller Function
  const getInitialComboSuggestions = async () => {
    setIsDataLoading(true);

    let reportType = null;
    let status = null;

    switch (type) {
      case Enums.LIDAR_NC_LIST_TYPE.LIDAR_VERIFICATION:
        reportType = 0;
        break;
      case Enums.LIDAR_NC_LIST_TYPE.PENDING_VERIFICATION_PMC:
        reportType = 1;
        status = 4;
        break;
      case Enums.LIDAR_NC_LIST_TYPE.PENDING_CONTRACTOR:
        reportType = 0;
        break;
      case Enums.LIDAR_NC_LIST_TYPE.REJECTED_CONTRACTOR:
        reportType = 1;
        status = 2;
        break;
      default:
        console.warn('Unhandled type in getInitialComboSuggestions');
    }

    try {
      const {success, resData, errorMessage} =
        await LidarNcServices.downloadLidarVerificationList(reportType, status);

      if (!success) {
        handleError('Error', errorMessage);
        return;
      }

      setNcDataList(resData);
    } catch (e) {
      handleError('Error', e.message);
      console.error(e.message);
    } finally {
      setIsDataLoading(false);
    }
  };

  useEffect(() => {
    async function getAsyncDetails() {
      await getInitialComboSuggestions();
    }
    getAsyncDetails();
  }, []);

  return [
    ncDataList,
    type,
    onEditPress,
    onDeletePress,
    onAddRemarksPress,
    handleValidationOfNc,
    isDataLoading,
  ];
};
