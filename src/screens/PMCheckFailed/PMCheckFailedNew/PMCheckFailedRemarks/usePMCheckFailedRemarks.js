import {useState} from 'react';
import {StackActions} from '@react-navigation/native';

import * as SqliteHelper from '../../../../utils/localStorage/sqlite.utils';
import * as PMCheckFailedDownload from '../../../../services/PMCheckFailedDownload.service';
import Enums from '../../../../constants/Enums';
import {Alert} from 'react-native';
import {handleError} from '../../../../utils/flashMsg';

export default function usePMCheckFailedRemarks(route, navigation) {
  const {ncData, type} = route.params;

  const [isImageModelOpen, setIsImageModelOpen] = useState(false);
  const [isApprovalImageModelOpen, setIsApprovalImageModelOpen] =
    useState(false);
  const [isHistoryModelOpen, setIsHistoryModelOpen] = useState(false);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [historicalData, setHistoricalData] = useState(undefined);
  const [yesNoModal, setYesNoModal] = useState(false);
  const [noModal, setNoModal] = useState(false);

  let freezeControls = true;
  let freezeControlsApproval = true;
  if (
    type === Enums.PMCHECKFAIL_LIST_TYPE.PENDING_ENTRY_CONTRACTOR ||
    type === Enums.PMCHECKFAIL_LIST_TYPE.REJECTED_CONTRACTOR
  ) {
    freezeControls = false;
  }

  if (type === Enums.PMCHECKFAIL_LIST_TYPE.PENDING_VERIFICATION_PMC) {
    freezeControlsApproval = false;
  }

  const [formValues, setFormValues] = useState({
    RootCause: {
      value: ncData?.RootCause || '',
      isValid: true,
    },
    CorrectiveAction: {
      value: ncData?.CorrectiveAction || '',
      isValid: true,
    },
    PreventiveAction: {
      value: ncData?.PreventiveAction || '',
      isValid: true,
    },
    ImagePathContractor: {
      value:
        type === Enums.PMCHECKFAIL_LIST_TYPE.REJECTED_CONTRACTOR
          ? ''
          : ncData?.ImagePathContractor || '',
      isValid: true,
    },
    ImagePathContractor2: {
      value:
        type === Enums.PMCHECKFAIL_LIST_TYPE.REJECTED_CONTRACTOR
          ? ''
          : ncData?.ImagePathContractor2 || '',
      isValid: true,
    },
    ImagePathContractor3: {
      value:
        type === Enums.PMCHECKFAIL_LIST_TYPE.REJECTED_CONTRACTOR
          ? ''
          : ncData?.ImagePathContractor3 || '',
      isValid: true,
    },
    RejectionReason: {
      value: ncData?.RejectionReason || '',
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

  const onHistoryPress = async () => {
    if (+ncData.OnlineDataId > 0) {
      setIsDataLoading(true);
      const ncRequestResult = await getHistoricData(ncData.OnlineDataId);
      console.log(ncRequestResult);

      setIsDataLoading(false);
      if (ncRequestResult.success === false) {
        Alert.alert(
          'NC Historic Data',
          'Failed TO Download NC Historic Details : ' +
            ncRequestResult.errorMessage,
        );
        return;
      }
      //formValues.historicData = ncRequestResult.ncData;
      setHistoricalData(ncRequestResult.ncData);
    }
    setIsHistoryModelOpen(true);
  };

  async function getHistoricData(ncId) {
    return await PMCheckFailedDownload.downloadHistoricalPMCheckFailData(ncId);
  }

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
    // Validation
    let rejectionReasonIsValid =
      formValues.RejectionReason.value.trim().length > 1;
    if (status === 'APPROVE') {
      rejectionReasonIsValid = true;
    }

    if (rejectionReasonIsValid === false) {
      Alert.alert('Enter Valid Data', 'Enter Rejection Reason.');
      return;
    }

    setIsDataLoading(true);
    await SqliteHelper.updatePmcheckFailedFinalStatus(
      status,
      formValues.RejectionReason.value,
      formValues.ApprovalImage.value,
      formValues.ApprovalImage2.value,
      formValues.ApprovalImage3.value,
      ncData.Id,
    )
      .then(async result => {
        //console.log(result);
      })
      .catch(error => {
        setError(error.toString());
      })
      .finally(() => {
        // const popAction = StackActions.pop(4);
        // navigation.dispatch(popAction);
        navigation.navigate('PMCheckFailedList', {type: type});
      });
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
      handleError(
        'Image Required',
        `Image 1 is mandatory. Kindly upload Image 1.`,
      );

      return;
    }

    const _ncData = {
      Id: ncData.Id,
      RootCause: formValues.RootCause.value.trim(),
      CorrectiveAction: formValues.CorrectiveAction.value.trim(),
      PreventiveAction: formValues.PreventiveAction.value.trim(),
      ImagePathContractor: formValues.ImagePathContractor.value.trim(),
      ImagePathContractor2: formValues.ImagePathContractor2.value.trim(),
      ImagePathContractor3: formValues.ImagePathContractor3.value.trim(),
    };

    //  Saving Data To Sqlite Database
    setIsDataLoading(true);
    await SqliteHelper.updatePmcheckFailedContractorRemarks(_ncData)
      .then(result => {
        //console.log(result);
      })
      .catch(error => {
        setError(error.toString());
      })
      .finally(() => {
        setIsDataLoading(false);
      });
    // const popAction = StackActions.pop(4);
    // navigation.dispatch(popAction);
    navigation.navigate('PMCheckFailedList', {type: type});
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
  ];
}
