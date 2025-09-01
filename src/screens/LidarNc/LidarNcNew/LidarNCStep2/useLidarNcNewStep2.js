import {Alert} from 'react-native';
import {useState, useEffect} from 'react';
import {StackActions} from '@react-navigation/native';

import * as SqliteHelper from '../../../../utils/localStorage/sqlite.utils';
import * as SuggestionService from '../../../../services/Suggestion.service';
import * as NcDownloader from '../../../../services/NcDownload.service';
import * as NcUploader from '../../../../services/NcUpload.service';
import * as LidarNcServices from '../../../../services/LidarNc.services';
import Enums from '../../../../constants/Enums';
import {handleError, handleSuccess} from '../../../../utils/flashMsg';
import * as GeoLocations from '../../../../utils/geoLocation.utils';
import {RouteName} from '../../../../constants/RouteName';

export default function useLidarNcNewStep2(route, navigation) {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [isHistoryModelOpen, setIsHistoryModelOpen] = useState(false);
  const [error, setError] = useState('');
  const [historicalData, setHistoricalData] = useState(undefined);
  const [saveLoading, setSaveLoading] = useState(false);

  //  To Store All The Combo Suggestion Data
  const [NcComboData, setNCComboData] = useState([]);
  const [severityComboData, setSeverityComboData] = useState([]);
  const [natureOccurrenceComboData, setNatureOccurrenceComboData] = useState(
    [],
  );

  const {formDataStep1, type} = route.params;

  const [isImageModelOpen, setIsImageModelOpen] = useState(false);

  let freezeControls = true;
  if (type === 0 || type === Enums.NC_LIST_TYPE.OFFLINE_ENTRY) {
    freezeControls = false;
  }

  const [formValues, setFormValues] = useState({
    ...formDataStep1,
  });

  function onItemSelected(inputIdentifier, enteredValue) {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: {
            Id: enteredValue ? enteredValue.id : '',
            Name: enteredValue ? enteredValue.title : '',
          },
          isValid: true,
        },
      };
    });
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
    if (number == 1) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          ImagePath: {
            value: imageData,
            isValid: true,
          },
        };
      });
    }
    if (number == 2) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          ImagePath2: {
            value: imageData,
            isValid: true,
          },
        };
      });
    }
    if (number == 3) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          ImagePath3: {
            value: imageData,
            isValid: true,
          },
        };
      });
    }
  };

  const onContractorRemarksPress = () => {
    let ncData = {
      ...formValues,
      // ImagePathApproval: formValues.ImagePathApproval.value,
      // ImagePathApproval2: formValues.ImagePathApproval2.value,
      // ImagePathApproval3: formValues.ImagePathApproval3.value,
    };
    navigation.navigate(RouteName.LidarNcRemarks, {ncData: ncData, type: type});
  };

  const onSavePress = async actionType => {
    try {
      // Validation
      const ncIsValid = formValues.NC.value.Name.trim().length > 1;
      const severityOfNCIsValid = true; // assuming it's always valid as set to '0'
      const natureOfOccurrenceIsValid =
        formValues.NatureOfOccurrence.value.Name.trim().length > 1;
      const commentsIsValid = formValues.Comments.value.trim().length > 1;
      const closureDateIsValid = formValues.ClosureDate.value.trim().length > 1;

      if (
        !ncIsValid ||
        !severityOfNCIsValid ||
        !natureOfOccurrenceIsValid ||
        !commentsIsValid ||
        !closureDateIsValid
      ) {
        setFormValues(curInputs => ({
          ...curInputs,
          NC: {
            value: curInputs.NC.value,
            isValid: ncIsValid,
          },
          SeverityOfNC: {
            value: '0',
            isValid: severityOfNCIsValid,
          },
          NatureOfOccurrence: {
            value: curInputs.NatureOfOccurrence.value,
            isValid: natureOfOccurrenceIsValid,
          },
          Comments: {
            value: curInputs.Comments.value,
            isValid: commentsIsValid,
          },
          ClosureDate: {
            value: curInputs.ClosureDate.value,
            isValid: closureDateIsValid,
          },
          ImagePath: {
            value: curInputs.ImagePath.value,
            isValid: true,
          },
          ImagePath2: {
            value: curInputs.ImagePath2.value,
            isValid: true,
          },
          ImagePath3: {
            value: curInputs.ImagePath3.value,
            isValid: true,
          },
        }));

        handleError(
          'Validation Error',
          'Please fill in all required fields correctly.',
        );
        return;
      }

      // if (!formValues?.ImagePath?.value) {
      //   handleError(
      //     'Missing Image',
      //     'Image 1 is mandatory. Kindly upload an image.',
      //   );
      //   return;
      // }

      setSaveLoading(true);

      const resData = await LidarNcServices.gplVerifyLidarNc(formValues, true);

      if (resData?.success) {
        handleSuccess(
          'Success',
          `Great! Your Lidar NC was submitted successfully. ID: ${formValues.Id}.`,
        );

        const popAction = StackActions.pop(3);
        navigation.dispatch(popAction);
        navigation.navigate(RouteName.LidarNcList, {
          type: Enums.LIDAR_NC_LIST_TYPE.LIDAR_VERIFICATION,
        });
      } else {
        handleError(
          'Submission Failed',
          resData?.message || 'Something went wrong during submission.',
        );
      }
    } catch (error) {
      console.error('onSavePress error:', error);
      handleError('Unexpected Error', error.toString());
    } finally {
      setSaveLoading(false);
    }
  };

  const onHistoryPress = async () => {
    if (+formValues.OnlineDataId > 0) {
      setIsDataLoading(true);
      const ncRequestResult = await getHistoricData(formValues.OnlineDataId);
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

  const onFaitAccompliPress = async () => {
    if (+formValues.OnlineDataId <= 0) {
      Alert.alert('Invalid', 'Online Data Id Not Valid');
      return;
    }
    Alert.alert('Are your sure?', 'Are you sure you want to Close It?', [
      {
        text: 'Yes',
        onPress: async () => {
          setIsDataLoading(true);
          await NcUploader.UploadFaitAccompli(+formValues.OnlineDataId)
            .then(async result => {
              Alert.alert('Success', 'Details Saved Successfully.');
              navigation.navigate('NCFaitAccompli');
              //await new Promise((resolve) => setTimeout(resolve, 1000));
            })
            .catch(error => {
              setError(error.toString());
            })
            .finally(() => {
              setIsDataLoading(false);
            });
        },
      },
      {
        text: 'No',
      },
    ]);
  };

  const onApproveRejectPress = async isApproved => {
    if (+formValues.Id <= 0) {
      Alert.alert('Invalid', 'Online Data Id Not Valid');
      return;
    }
    Alert.alert('Are your sure?', 'Are you sure?', [
      {
        text: 'Yes',
        onPress: async () => {
          setIsDataLoading(true);
          await SqliteHelper.updateQAApprovalStatus(formValues.Id, isApproved)
            .then(result => {
              Alert.alert('Success', 'Details Saved Successfully.');
              const popAction = StackActions.pop(3);
              navigation.dispatch(popAction);
              navigation.navigate('NCList', {
                type: Enums.NC_LIST_TYPE.QA_APPROVAL_PENDING,
              });
            })
            .catch(error => {
              setError(error);
            })
            .finally(() => {
              setIsDataLoading(false);
            });
        },
      },
      {
        text: 'No',
      },
    ]);
  };

  async function getHistoricData(ncId) {
    return await NcDownloader.downloadHistoricalNCData(ncId);
  }

  const getInitialComboSuggestions = async () => {
    setIsDataLoading(true);
    setNCComboData(
      await SuggestionService.GetNCSuggestion(formValues?.Activity?.value?.Id),
    );
    setSeverityComboData(await SuggestionService.GetSeveritySuggestion());
    setNatureOccurrenceComboData(
      await SuggestionService.GetNatureOccurrenceSuggestion(),
    );
    setIsDataLoading(false);
  };

  // Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails() {
      await getInitialComboSuggestions();
    }
    getAsyncDetails();
  }, []);

  return [
    formValues,
    onTextChanged,
    onItemSelected,
    onSavePress,
    isImageModelOpen,
    setIsImageModelOpen,
    onImageSelected,
    isDataLoading,
    error,
    freezeControls,
    type,
    onContractorRemarksPress,
    NcComboData,
    severityComboData,
    natureOccurrenceComboData,
    isHistoryModelOpen,
    setIsHistoryModelOpen,
    onHistoryPress,
    historicalData,
    onFaitAccompliPress,
    onApproveRejectPress,
  ];
}
