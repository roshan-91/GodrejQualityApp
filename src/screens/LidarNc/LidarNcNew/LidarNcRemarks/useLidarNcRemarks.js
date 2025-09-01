import {useState} from 'react';
import {StackActions} from '@react-navigation/native';

import Enums from '../../../../constants/Enums';
import {Alert} from 'react-native';
import * as NcDownloader from '../../../../services/NcDownload.service';
import {handleError, handleSuccess} from '../../../../utils/flashMsg';
import * as LidarNcServices from '../../../../services/LidarNc.services';
import {RouteName} from '../../../../constants/RouteName';

export default function useLidarNcRemarks(route, navigation) {
  const {ncData, type} = route.params;

  const [isImageModelOpen, setIsImageModelOpen] = useState(false);
  const [isApprovalImageModelOpen, setIsApprovalImageModelOpen] =
    useState(false);
  const [isHistoryModelOpen, setIsHistoryModelOpen] = useState(false);
  const [historicalData, setHistoricalData] = useState(undefined);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [yesNoModal, setYesNoModal] = useState(false);
  const [noModal, setNoModal] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);

  let freezeControls = true;
  let freezeControlsApproval = true;
  if (
    type === Enums.NC_LIST_TYPE.PENDING_ENTRY_CONTRACTOR ||
    type === Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR
  ) {
    freezeControls = false;
  }

  if (type === Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC) {
    freezeControlsApproval = false;
  }

  const [formValues, setFormValues] = useState({
    ...ncData,
    RootCause: {
      value: ncData?.rootCause || '',
      isValid: true,
    },
    CorrectiveAction: {
      value: ncData?.correction || '',
      isValid: true,
    },
    PreventiveAction: {
      value: ncData?.correctiveAction || '',
      isValid: true,
    },
    ImagePathContractor: {
      value: ncData?.ImagePathContractor || '',
      isValid: true,
    },
    ImagePathContractor2: {
      value: ncData?.ImagePathContractor2 || '',
      isValid: true,
    },
    ImagePathContractor3: {
      value: ncData?.ImagePathContractor3 || '',
      isValid: true,
    },
    RejectionReason: {
      value: ncData?.rejectReason || '',
      isValid: true,
    },
    ApprovalImage: {
      value: ncData?.ApprovalImage || '',
      isValid: true,
    },
    ApprovalImage2: {
      value: ncData?.ApprovalImage2 || '',
      isValid: true,
    },
    ApprovalImage3: {
      value: ncData?.ApprovalImage3 || '',
      isValid: true,
    },
  });

  function onTextChanged(inputIdentifier, enteredValue) {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: enteredValue,
          isValid: true,
        },
      };
    });
  }

  const onHistoryPress = async () => {
    if (+ncData.liderDataId > 0) {
      setIsDataLoading(true);
      // const ncRequestResult = await getHistoricData(ncData.OnlineDataId);
      const ncRequestResult = await LidarNcServices.downloadHistoricalLidarNc(
        ncData.liderNcId,
      );

      setIsDataLoading(false);
      if (ncRequestResult.success === false) {
        Alert.alert(
          'NC Historic Data',
          'Failed TO Download NC Historic Details : ' +
            ncRequestResult.errorMessage,
        );
        return;
      }
      ncData.historicData = ncRequestResult.ncData;
      setHistoricalData(ncRequestResult.ncData);
    }
    setIsHistoryModelOpen(true);
  };

  const onImageSelected = async (number, imageData) => {
    if (number === 1) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          ImagePathContractor: {
            value: imageData,
            isValid: true,
          },
        };
      });
    }
    if (number === 2) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          ImagePathContractor2: {
            value: imageData,
            isValid: true,
          },
        };
      });
    }
    if (number === 3) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          ImagePathContractor3: {
            value: imageData,
            isValid: true,
          },
        };
      });
    }
  };

  const onApprovalImageSelected = async (number, imageData) => {
    if (number === 1) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          ApprovalImage: {
            value: imageData,
            isValid: true,
          },
        };
      });
    }
    if (number === 2) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          ApprovalImage2: {
            value: imageData,
            isValid: true,
          },
        };
      });
    }
    if (number === 3) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          ApprovalImage3: {
            value: imageData,
            isValid: true,
          },
        };
      });
    }
  };

  const onApproveRejectPress = async status => {
    // Validate rejection reason unless status is APPROVE
    // console.log(status);
    const rejectionReason = formValues?.RejectionReason?.value;
    const isRejectionValid = status == 3 || rejectionReason.length > 1;

    if (!isRejectionValid) {
      Alert.alert('Enter Valid Data', 'Enter Rejection Reason.');

      return;
    }

    setBtnLoading(true);
    setYesNoModal(false);

    const _ncData = {
      Id: ncData.Id,
      Status: status,
      RejectReason: rejectionReason || '',
      ImagePathContractor: formValues.ApprovalImage.value,
      ImagePathContractor2: formValues.ApprovalImage2.value,
      ImagePathContractor3: formValues.ApprovalImage3.value,
    };

    try {
      const approvalRes = await LidarNcServices.GplApproveRejectLidarNc(
        _ncData,
      );
      if (!approvalRes.success) {
        throw new Error(approvalRes.errorMessage || 'Approval failed');
      }

      // Success: navigate
      handleSuccess('Success', `Lidar Nc submitted successfully !`);
      navigation.navigate(RouteName.LidarNcList, {
        type: Enums.LIDAR_NC_LIST_TYPE.PENDING_VERIFICATION_PMC,
      });
    } catch (error) {
      // console.log(error);
      handleError('Error', error.message || 'Something went wrong.');
    } finally {
      setBtnLoading(false);
    }
  };

  const onSavePress = async () => {
    // Validation
    const rootCauseIsValid = formValues.RootCause.value.trim().length > 1;
    const correctiveActionIsValid =
      formValues.CorrectiveAction.value.trim().length > 1;
    const preventiveActionIsValid =
      formValues.PreventiveAction.value.trim().length > 1;

    if (
      !rootCauseIsValid ||
      !correctiveActionIsValid ||
      !preventiveActionIsValid
    ) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          RootCause: {
            value: curInputs.RootCause.value,
            isValid: rootCauseIsValid,
          },
          CorrectiveAction: {
            value: curInputs.CorrectiveAction.value,
            isValid: correctiveActionIsValid,
          },
          PreventiveAction: {
            value: curInputs.PreventiveAction.value,
            isValid: preventiveActionIsValid,
          },
          ImagePathContractor: {
            value: curInputs.ImagePathContractor.value,
            isValid: true,
          },
          ImagePathContractor2: {
            value: curInputs.ImagePathContractor2.value,
            isValid: true,
          },
          ImagePathContractor3: {
            value: curInputs.ImagePathContractor3.value,
            isValid: true,
          },
        };
      });
      //console.log(formValues);
      return;
    }

    if (formValues.ImagePathContractor.value == '') {
      handleError('Error', 'Image 1 is mandatory kindly upload Image.');

      return;
    }
    setBtnLoading(true);

    const _ncData = {
      Id: ncData.Id,
      Status: 4, //compliance status
      RootCause: formValues.RootCause.value.trim(),
      Correction: formValues.CorrectiveAction.value.trim(),
      CorrectiveAction: formValues.PreventiveAction.value.trim(),
      ImagePathContractor: formValues.ImagePathContractor.value.trim(),
      ImagePathContractor2: formValues.ImagePathContractor2.value.trim(),
      ImagePathContractor3: formValues.ImagePathContractor3.value.trim(),
    };
    try {
      const resData = await LidarNcServices.UploadLidarNContractorDetails(
        _ncData,
      );
      if (resData.success) {
        setBtnLoading(false);
        navigation.navigate(RouteName.LidarNcList, {
          type: Enums.LIDAR_NC_LIST_TYPE.PENDING_CONTRACTOR,
        });
      } else {
        handleError('Error', resData.errorMessage);
      }
    } catch (e) {
      handleError('Error', e.toString());
    } finally {
      setBtnLoading(false);
    }
  };

  return [
    formValues,
    onTextChanged,
    onSavePress,
    isImageModelOpen,
    setIsImageModelOpen,
    onImageSelected,
    isDataLoading,
    error,
    freezeControls,
    type,
    onApproveRejectPress,
    onApprovalImageSelected,
    isApprovalImageModelOpen,
    setIsApprovalImageModelOpen,
    freezeControlsApproval,
    isHistoryModelOpen,
    setIsHistoryModelOpen,
    ncData,
    onHistoryPress,
    historicalData,
    yesNoModal,
    setYesNoModal,
    noModal,
    setNoModal,
    setIsDataLoading,
    btnLoading,
  ];
}
