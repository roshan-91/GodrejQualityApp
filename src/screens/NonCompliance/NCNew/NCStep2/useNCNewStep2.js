import {Alert} from 'react-native';
import {useState, useEffect} from 'react';
import {StackActions} from '@react-navigation/native';

import * as SqliteHelper from './../../../../utils/localStorage/sqlite.utils';
import * as SuggestionService from './../../../../services/Suggestion.service';
import * as NcDownloader from './../../../../services/NcDownload.service';
import * as NcUploader from './../../../../services/NcUpload.service';
import Enums from './../../../../constants/Enums';
import {handleError} from '../../../../utils/flashMsg';
import * as GeoLocations from '../../../../utils/geoLocation.utils';

export default function useNCNewStep2(route, navigation) {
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
    navigation.navigate('NCRemarks', {ncData: ncData, type: type});
  };

  const onSavePress = async actionType => {
    // Validation
    const ncIsValid = formValues.NC.value.Name.trim().length > 1;
    const severityOfNCIsValid = '0';
    // formValues.SeverityOfNC.value.Name.trim().length > 1;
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
      setFormValues(curInputs => {
        return {
          ...curInputs,
          NC: {
            value: curInputs.NC.value,
            isValid: ncIsValid,
          },
          SeverityOfNC: {
            // value: curInputs.SeverityOfNC.value,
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
        };
      });

      return;
    }
    // if (formValues?.ImagePath?.value == '') {
    //   handleError('Error', 'Image 1 is mandatory. Kindly upload an image');
    //   return;
    // }

    setSaveLoading(true);

    const geofenceRegion = {
      latitude: formDataStep1?.GeoFenceRegion?.geoFenceRegionLatitude,
      longitude: formDataStep1?.GeoFenceRegion?.geoFenceRegionLongitude,
      radius: formDataStep1?.GeoFenceRegion?.geoFenceRegionRadius,
    };

    const res = await GeoLocations.useLocation(geofenceRegion);
    console.log('resssss============', geofenceRegion);

    if (!res.userWithinFence) {
      Alert.alert(
        'Warning',
        `Your current location is far from the tower selected ${res?.distance} meter`,
      );
    }

    if (!res.success) {
      setSaveLoading(false);
      return;
    }

    const ncData = {
      Id: formValues.Id,
      ProjectID: formValues.Project.value.Id,
      ProjectName: formValues.Project.value.Name,
      PhaseId: formValues.Phase.value.Id,
      PhaseName: formValues.Phase.value.Name,
      TowerId: formValues.Tower.value.Id,
      TowerName: formValues.Tower.value.Name,
      FloorId: formValues.Floor.value.Id,
      FloorName: formValues.Floor.value.Name,
      FlatId: formValues.Flat.value.Id,
      FlatNo: formValues.Flat.value.Name,
      //MasterLocationId: formValues.MasterLocation.value.Id,
      MasterLocation: formValues.MasterLocation.value.trim(),
      ContractorId: formValues.Contractor.value.Id,
      ContractorName: formValues.Contractor.value.Name,
      ActivityId: formValues.Activity.value.Id,
      ActivityName: formValues.Activity.value.Name,
      TowerInchargeId: formValues.TowerIncharge.value.Id,
      TowerInchargeName: formValues.TowerIncharge.value.Name,
      NCId: formValues.NC.value.Id,
      NCName: formValues.NC.value.Name,
      // SeverityId: formValues.SeverityOfNC.value.Id,
      SeverityId: '0',

      // SeverityName: formValues.SeverityOfNC.value.Name,
      SeverityName: 'default',
      NatureOfOccurrenceId: formValues.NatureOfOccurrence.value.Id,
      NatureOfOccurrenceName: formValues.NatureOfOccurrence.value.Name,
      NCComments: formValues.Comments.value.trim(),
      ClosureDate: formValues.ClosureDate.value,
      ImagePath: formValues.ImagePath.value,
      ImagePath2: formValues.ImagePath2.value,
      ImagePath3: formValues.ImagePath3.value,
      SubmitLat: res?.currentLat,
      SubmitLong: res?.currentLong,
      UserWithinFence: res?.userWithinFence,
      Address: res?.address,
      Distance: res?.distance,
    };

    //  Saving Data To Sqlite Database
    setIsDataLoading(true);
    await SqliteHelper.saveNC(ncData)
      .then(result => {
        //console.log(result);
      })
      .catch(error => {
        setError(error);
      })
      .finally(() => {
        setSaveLoading(false);
        setIsDataLoading(false);
      });

    if (actionType === 'SAVE_AND_NEW') {
      const popAction = StackActions.pop(2);
      navigation.dispatch(popAction);

      const itemData = {
        Id: 0,
        ProjectID: ncData.ProjectID,
        ProjectName: ncData.ProjectName,
        PhaseId: ncData.PhaseId,
        PhaseName: ncData.PhaseName,
        TowerId: ncData.TowerId,
        TowerName: ncData.TowerName,
        FloorId: ncData.FloorId,
        FloorName: ncData.FloorName,
        FlatId: ncData.FlatId,
        FlatNo: ncData.FlatNo,
        //MasterLocationId: ncData.MasterLocationId,
        MasterLocation: ncData.MasterLocation,
        ContractorId: ncData.ContractorId,
        ContractorName: ncData.ContractorName,
        ActivityId: ncData.ActivityId,
        ActivityName: ncData.ActivityName,
        TowerInchargeId: ncData.TowerInchargeId,
        TowerInchargeName: ncData.TowerInchargeName,
      };

      navigation.navigate('NCNew', {ncData: itemData, type: type});
    }
    if (actionType === 'SAVE_ONLY') {
      const popAction = StackActions.pop(2);
      navigation.dispatch(popAction);
      navigation.navigate('NCList', {type: Enums.NC_LIST_TYPE.OFFLINE_ENTRY});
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
      await SuggestionService.GetNCSuggestion(formValues.Activity.value.Id),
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
