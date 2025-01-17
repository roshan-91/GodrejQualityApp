import React, {useState, useEffect} from 'react';
import {Alert} from 'react-native';
import {StackActions} from '@react-navigation/native';

import * as SqliteHelper from '../../../../utils/localStorage/strRepo_local';
import * as SuggestionService from './../../../../services/Suggestion.service';
import Enums from './../../../../constants/Enums';
import * as WirDownloader from './../../../../services/WirDownload.service';

import * as GeoLocations from '../../../../utils/geoLocation.utils';
import {RouteName} from '../../../../constants/RouteName';
import {handleSuccess} from '../../../../utils/flashMsg';

export default function useStrRepoNewStep2(route, navigation) {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [yesNoModal, setYesNoModal] = useState(false);
  const [noModal, setNoModal] = useState(false);

  //  To Store All The Combo Suggestion Data
  const [checkListDisplayData, setCheckListDisplayData] = useState([]);
  const [checkListData, setCheckListData] = useState([]);
  const [checkListGroupData, setCheckListGroupData] = useState([]);
  const [saveLoading, setSaveLoading] = useState(false);

  const [historicData, setHistoricData] = useState([]);

  const {formDataStep1, type} = route.params;

  let freezeControls = true;
  if (type === 0 || type === Enums.WIR_LIST_TYPE.OFFLINE_ENTRY) {
    freezeControls = false;
  }

  const [formValues, setFormValues] = useState({
    ...formDataStep1,
  });

  const getCheckListGroupSuggestion = async () => {
    setIsDataLoading(true);
    setCheckListGroupData(
      await SuggestionService.GetCheckListGroupSuggestion(
        formDataStep1.Activity.value.Id,
        'consultant',
      ),
    );

    setIsDataLoading(false);
  };

  const updateCheckListData = itemData => {
    const newCheckList = [...checkListData];

    let index = -1;
    const oldData = newCheckList.filter((element, _index) => {
      if (element.ItemId === itemData.ItemId) {
        index = _index;
        return element;
      }
    });

    if (index != -1) {
      //newCheckList[index] = itemData;
      //console.log(newCheckList[index]);

      setCheckListData(prevData => {
        prevData[index] = itemData;
        //console.log(prevData[index]);
        return prevData;
      });
    }
  };

  const onSavePress = async actionType => {
    setSaveLoading(true);

    const geofenceRegion = {
      latitude: formDataStep1?.GeoFenceRegion?.geoFenceRegionLatitude,
      longitude: formDataStep1?.GeoFenceRegion?.geoFenceRegionLongitude,
      radius: formDataStep1?.GeoFenceRegion?.geoFenceRegionRadius,
    };

    const res = await GeoLocations.useLocation(geofenceRegion);
    if (!res.userWithinFence) {
      Alert.alert(
        'Warning',
        `Your current location is far from the tower selected ${res?.distance} meter`,
      );
      setSaveLoading(false);
    }

    if (!res.success) {
      setSaveLoading(false);
      return;
    }

    for (const singleItem of checkListData) {
      if (
        singleItem.Answer === '' ||
        singleItem.Answer === undefined ||
        singleItem.Answer === null
      ) {
        Alert.alert(
          'Missing Details',
          `Please Select Data At Question Number ${singleItem.SerialNo}`,
        );
        setSaveLoading(false);
        return;
      }
      if (
        singleItem.Answer === 'FAIL' &&
        (type === Enums.STRUCTURAL_REPO_LIST_TYPE.PENDING_ENTRY_GPL ||
          type === Enums.STRUCTURAL_REPO_LIST_TYPE.REJECTED_ENTRY_GPL)
      ) {
        Alert.alert(
          'Missing Details',
          `Can Not Select 'FAIL' At Question Number ${singleItem.SerialNo}`,
        );
        setSaveLoading(false);
        return;
      }
    }

    setFormValues(curInputs => {
      return {
        ...curInputs,
        checkListData: {...checkListData},
      };
    });

    const wirData = {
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
      CheckListData: checkListData,
      // TowerInchargeId: formValues.TowerIncharge.value.Id,
      // TowerInchargeName: formValues.TowerIncharge.value.Name,
      TowerInchargeId: 0,
      TowerInchargeName: '',
      SubmitLat: res?.currentLat,
      SubmitLong: res?.currentLong,
      UserWithinFence: res?.userWithinFence,
      Address: res?.address,
      Distance: res?.distance,
    };

    //  Saving Data To Sqlite Database
    setIsDataLoading(true);
    await SqliteHelper.saveStruRepo_Master(wirData)
      .then(async result => {
        let masterId = result.insertId;
        if (formValues.Id > 0) {
          masterId = formValues.Id;
        }
        for (let i = 0; i < wirData.CheckListData.length; i++) {
          await SqliteHelper.saveStruRepo_Child(
            wirData.CheckListData[i],
            masterId,
          )
            .then()
            .catch(error => {
              setSaveLoading(false);
              console.log('ERROR : ', error);
              setError(error);
            });
        }
      })
      .catch(error => {
        console.log('Error', error);
        setError(error);
      })
      .finally(data => {
        setIsDataLoading(false);
        setSaveLoading(false);
        const popAction = StackActions.pop(2);
        navigation.dispatch(popAction);
        navigation.navigate(RouteName.StrRepoList, {type: type});

        console.log('All Data Saved');
      });
    if (actionType === 'SAVE_AND_NEW') {
      const popAction = StackActions.pop(2);
      navigation.dispatch(popAction);

      const itemData = {
        Id: 0,
        ProjectID: wirData.ProjectID,
        ProjectName: wirData.ProjectName,
        PhaseId: wirData.PhaseId,
        PhaseName: wirData.PhaseName,
        TowerId: wirData.TowerId,
        TowerName: wirData.TowerName,
        FloorId: wirData.FloorId,
        FloorName: wirData.FloorName,
        FlatId: wirData.FlatId,
        FlatNo: wirData.FlatNo,
        //MasterLocationId: wirData.MasterLocationId,
        MasterLocation: wirData.MasterLocation,
        ContractorId: wirData.ContractorId,
        ContractorName: wirData.ContractorName,
        ActivityId: wirData.ActivityId,
        ActivityName: wirData.ActivityName,
        TowerInchargeId: wirData.TowerInchargeId,
        TowerInchargeName: formValues.TowerInchargeName,
        CheckListData: [],
      };

      for (let i = 0; i < wirData.CheckListData.length; i++) {
        itemData.CheckListData.push({...wirData.CheckListData[i], Id: 0});
      }

      navigation.navigate(RouteName.StrRepoNew, {
        wirData: itemData,
        type: type,
      });
    }
  };

  const onApproveRejectPress = async isApproved => {
    if (+formValues.Id <= 0) {
      Alert.alert('Invalid', 'Online Data Id Not Valid');
      return;
    }
    Alert.alert('Are you sure?', 'Are you sure?', [
      {
        text: 'Yes',
        onPress: async () => {
          setIsDataLoading(true);
          try {
            const result = await SqliteHelper.updateStruRepoApproveStatus(
              formValues,
              isApproved,
              checkListData,
            );

            handleSuccess('Success', 'Details Saved Successfully.');

            // Navigate to the desired screen
            const popAction = StackActions.pop(3);
            navigation.dispatch(popAction);
            navigation.navigate(RouteName.StrRepoList, {
              type: Enums.STRUCTURAL_REPO_LIST_TYPE
                .PENDING_VERIFICATION_CONSULTANT,
            });
          } catch (error) {
            console.error('Error updating status:', error);
            setError(error);
          } finally {
            setIsDataLoading(false);
          }
        },
      },
      {
        text: 'No',
      },
    ]);
  };

  const onDownloadHistoricalDataPress = async () => {
    console.log('formValues.OnlineDataId : ' + formValues.OnlineDataId);
    if (formValues.OnlineDataId > 0) {
      setIsDataLoading(true);
      const wirRequestResult = await getHistoricData(formValues.OnlineDataId);

      setIsDataLoading(false);
      if (wirRequestResult.success === false) {
        Alert.alert(
          'WIR Historic Data',
          'Failed TO Download WIR Historic Details : ' +
            wirRequestResult.errorMessage,
        );
        return;
      }
      formValues.historicData = wirRequestResult.wirData;
      setHistoricData(wirRequestResult.wirData);

      console.log('Downloaded Historic Data');
    }
  };

  const onVerificationPress = async IsRejected => {
    setNoModal(false);

    for (const singleItem of checkListData) {
      if (
        singleItem.Answer === '' ||
        singleItem.Answer === undefined ||
        singleItem.Answer === null
      ) {
        Alert.alert(
          'Missing Details',
          `Please Select Data At Question Number ${singleItem.SerialNo}`,
        );
        return;
      }

      if (
        (singleItem.Answer === 'FAIL' || singleItem.Answer === 'NO') &&
        (singleItem.PMCDescription === '' ||
          singleItem.PMCDescription === null ||
          singleItem.PMCDescription === undefined)
      ) {
        Alert.alert(
          'Missing Details',
          `Enter Rejection Details At Question Number ${singleItem.SerialNo}`,
        );
        return;
      }
    }

    setFormValues(curInputs => {
      return {
        ...curInputs,
        checkListData: {...checkListData},
      };
    });

    const wirData = {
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
      // ContractorId: formValues.Contractor.value.Id,
      // ContractorName: formValues.Contractor.value.Name,
      ContractorId: 0,
      ContractorName: '',
      ActivityId: formValues.Activity.value.Id,
      ActivityName: formValues.Activity.value.Name,
      // TowerInchargeId: formValues.TowerIncharge.value.Id,
      // TowerInchargeName: formValues.TowerIncharge.value.Name,
      TowerInchargeId: 0,
      TowerInchargeName: '',
      CheckListData: checkListData,
    };

    //  Saving Data To Sqlite Database
    setIsDataLoading(true);
    await SqliteHelper.saveWIR_Master(wirData)
      .then(async result => {
        let masterId = result.insertId;
        if (formValues.Id > 0) {
          masterId = formValues.Id;
        }

        for (let i = 0; i < wirData.CheckListData.length; i++) {
          await SqliteHelper.saveWIR_Child(wirData.CheckListData[i], masterId)
            .then(async result => {})
            .catch(error => {
              console.log('ERROR : ', error);
              setError(error);
            });
        }
      })
      .catch(error => {
        console.log(error);
        setError(error);
      });

    await SqliteHelper.updateWIRRejectionData(IsRejected, formValues.Id)
      .then(async result => {})
      .catch(error => {
        console.log(error);
        setError(error);
      })
      .finally(data => {
        setIsDataLoading(false);
        console.log('Approval Data Updated');
      });

    const popAction = StackActions.pop(3);
    navigation.dispatch(popAction);
    navigation.navigate(RouteName.StrRepoList, {
      type: Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC,
    });
  };

  const onFixPress = async () => {
    try {
      setSaveLoading(true);

      for (const singleItem of checkListData) {
        if (!singleItem.Answer || singleItem.Answer.trim() === '') {
          Alert.alert('Missing Details', `Please Select Data At Question`);
          setSaveLoading(false);
          return;
        }

        if (
          singleItem.Answer === 'FAIL' &&
          (type === Enums.STRUCTURAL_REPO_LIST_TYPE.PENDING_ENTRY_GPL ||
            type === Enums.STRUCTURAL_REPO_LIST_TYPE.REJECTED_ENTRY_GPL)
        ) {
          Alert.alert('Invalid Selection', `Cannot Select 'FAIL' `);
          setSaveLoading(false);
          return;
        }
      }

      await SqliteHelper.updateMasterListStatus(
        formValues,
        Enums.LIST_STATUS.COMPLIANCE,
        checkListData,
      );
      setSaveLoading(false);

      navigation.navigate(RouteName.StrRepoList, {
        type: Enums.STRUCTURAL_REPO_LIST_TYPE.PENDING_ENTRY_GPL,
      });
    } catch (error) {
      console.error('Error in onFixPress:', error);
    } finally {
      setSaveLoading(false);
    }
  };

  const getCheckListSuggestion = async () => {
    setIsDataLoading(true);
    const displayData = [];
    const finalData = [];

    if (formValues.CheckListData === undefined || formValues.Id === 0) {
      let counter = 1;
      for (let i = 0; i < checkListGroupData.length; i++) {
        const data = await SuggestionService.GetCheckListSuggestion(
          checkListGroupData[i].id,
          counter,
          'consultant',
        );
        displayData.push({
          title: checkListGroupData[i].title,
          data: [...data],
        });
        data.forEach(element => {
          finalData.push({
            ...element,
            Id: 0,
          });
        });
        counter = counter + data.length;
      }
      setCheckListDisplayData(displayData);
      setCheckListData(finalData);
    } else {
      let counter = 1;
      // for (let i = 0; i < checkListGroupData.length; i++) {
      // const checklistArray = formValues.CheckListData.filter(data => {
      //   return data.GroupId === checkListGroupData[i].id;
      // })
      const checklistArray = formValues.CheckListData.map(data => {
        let _answer = data.Answer;

        return {
          Id: data.Id,
          SerialNo: counter++,
          ItemId: data?.ItemId,
          ItemName: data?.ItemName,
          ActivityId: data?.ActivityId,
          GroupId: data?.GroupId,
          GroupName: data?.GroupName,
          Answer: _answer,
          Remarks: data?.Remarks,
          PMCDescription: data?.PMCDescription,
          ImagePath1: data?.ImagePath1,
          ImagePath2: data?.ImagePath2,
          ImagePath3: data?.ImagePath3,
          OnlineCheklistId: data?.OnlineCheklistId,
        };
      }).sort((a, b) => {
        return a.ItemId - b.ItemId;
      });

      displayData.push({
        title: formValues.Activity.value.Name,
        data: [...checklistArray],
      });
      // }

      setCheckListDisplayData(displayData);
      setCheckListData(formValues.CheckListData);
    }

    setIsDataLoading(false);
  };

  // Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails() {
      await getCheckListGroupSuggestion();
    }
    getAsyncDetails();
  }, []);

  async function getHistoricData(wirId) {
    return await WirDownloader.downloadHistoricalWIRData(wirId);
  }

  //Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails() {
      await getCheckListSuggestion();
    }
    getAsyncDetails();
  }, [checkListGroupData]);

  return [
    formValues,
    checkListDisplayData,
    isDataLoading,
    error,
    freezeControls,
    type,
    updateCheckListData,
    onSavePress,
    onVerificationPress,
    onDownloadHistoricalDataPress,
    historicData,
    onApproveRejectPress,
    yesNoModal,
    setYesNoModal,
    noModal,
    setNoModal,
    setIsDataLoading,
    saveLoading,
    onFixPress,
  ];
}
