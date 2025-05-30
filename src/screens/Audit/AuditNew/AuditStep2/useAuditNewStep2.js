import React, {useState, useEffect} from 'react';
import {Alert} from 'react-native';
import {StackActions} from '@react-navigation/native';

import * as SqliteHelper from '../../../../utils/localStorage/sqlite.utils';
import * as SuggestionService from '../../../../services/Suggestion.service';
import * as AuditDownloader from '../../../../services/AuditDownload.service';
import Enums from '../../../../constants/Enums';
import {handleError} from '../../../../utils/flashMsg';

export default function useAuditNewStep2(route, navigation) {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [historicData, setHistoricData] = useState([]);

  //  To Store All The Combo Suggestion Data
  const [checkListDisplayData, setCheckListDisplayData] = useState([]);
  const [checkListData, setCheckListData] = useState([]);
  const [checkListGroupData, setCheckListGroupData] = useState([]);

  const {formDataStep1, type} = route.params;

  let freezeControls = true;
  if (type === 0 || type === Enums.AUDIT_LIST_TYPE.OFFLINE_ENTRY) {
    freezeControls = false;
  }

  const [formValues, setFormValues] = useState({
    ...formDataStep1,
  });

  const getCheckListGroupSuggestion = async () => {
    setIsDataLoading(true);
    //for snag audit

    const type = formValues?.AuditPlannerTypeId === 2 ? 'snag' : 'auditQT_V2';
    const checkListData = await SuggestionService.GetCheckListGroupSuggestion(
      formDataStep1.Activity.value.Id,
      type,
    );
    setCheckListGroupData(checkListData);
    setIsDataLoading(false);
  };

  const onDownloadHistoricalDataPress = async () => {
    if (formValues.OnlineDataId > 0) {
      setIsDataLoading(true);
      const auditRequestResult = await getHistoricData(formValues.OnlineDataId);

      setIsDataLoading(false);
      if (auditRequestResult.success === false) {
        Alert.alert(
          'Audit Historic Data',
          'Failed TO Download Audit Historic Details : ' +
            auditRequestResult.errorMessage,
        );
        return;
      }
      formValues.historicData = auditRequestResult.auditData;
      setHistoricData(auditRequestResult.auditData);
      console.log('Downloaded Historic Data');
    }
  };

  async function getHistoricData(auditData) {
    return await AuditDownloader.downloadHistoricalAuditData(auditData);
  }

  const updateCheckListData = itemData => {
    // const newCheckList = [...checkListData];
    // for (var i = 0; i < newCheckList.length; i++) {
    //     if (newCheckList[i].ItemId === itemData.ItemId) {
    //         itemData.Id = newCheckList[i].Id;
    //         newCheckList[i] = itemData;
    //         break;
    //     }
    // }
    // setCheckListData(newCheckList);

    const newCheckList = [...checkListData];

    let index = -1;
    const oldData = newCheckList.filter((element, _index) => {
      if (element.ItemId === itemData.ItemId) {
        index = _index;
        return element;
      }
    });

    if (index != -1) {
      setCheckListData(prevData => {
        prevData[index] = itemData;
        //console.log(prevData[index]);
        return prevData;
      });
    } else {
      console.log('====================================');
      console.log('QUESTION NOT FOUND AUDIT');
      console.log('====================================');
    }
  };

  const onSavePress = async actionType => {
    // Validation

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
        singleItem.Answer === 'FAIL' &&
        (type === Enums.AUDIT_LIST_TYPE.DOWNLOADED_CONTRACTOR ||
          type === Enums.AUDIT_LIST_TYPE.REJECTED_CONTRACTOR)
      ) {
        Alert.alert(
          'Missing Details',
          `Can Not Select 'FAIL' At Question Number ${singleItem.SerialNo}`,
        );
        return;
      }
      if (singleItem.Answer == 'FAIL' && singleItem.ImagePath1 == '') {
        handleError(
          'Missing Information',
          `Image 1 is mandatory. Please upload the required image. At Question Number ${singleItem.SerialNo}`,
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

    const auditData = {
      // Id: formValues.Id,
      Id: formValues.Id,
      AuditId: formValues?.AuditId,
      PlannerId: formValues.PlannerId || formValues.OnlineId,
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
      SqftArea: formValues.SqftArea.value.trim(),
      AuditPlannerTypeId: formValues.AuditPlannerTypeId,
      CheckListData: checkListData,
    };

    //  Saving Data To Sqlite Database
    setIsDataLoading(true);

    await SqliteHelper.saveAudit_Master(auditData)
      .then(async result => {
        let masterId = result.insertId;
        if (formValues.Id > 0) {
          masterId = formValues.Id;
        }

        for (let i = 0; i < auditData.CheckListData.length; i++) {
          await SqliteHelper.saveAudit_Child(
            auditData.CheckListData[i],
            masterId,
          )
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
      })
      .finally(data => {
        setIsDataLoading(false);
        console.log('All Data Saved');
      });
    if (actionType === 'SAVE_AND_NEW') {
      const itemData = {
        Id: 0,
        PlannerId: auditData.PlannerId,
        ProjectID: auditData.ProjectID,
        ProjectName: auditData.ProjectName,
        PhaseId: auditData.PhaseId,
        PhaseName: auditData.PhaseName,
        TowerId: auditData.TowerId,
        TowerName: auditData.TowerName,
        FloorId: auditData.FloorId,
        FloorName: auditData.FloorName,
        FlatId: auditData.FlatId,
        FlatNo: auditData.FlatNo,
        //MasterLocationId: auditData.MasterLocationId,
        MasterLocation: auditData.MasterLocation,
        ContractorId: auditData.ContractorId,
        ContractorName: auditData.ContractorName,
        ActivityId: auditData.ActivityId,
        ActivityName: auditData.ActivityName,
        SqftArea: auditData.SqftArea,
        AuditPlannerTypeId: auditData?.AuditPlannerTypeId,
        CheckListData: [],
      };

      for (let i = 0; i < auditData.CheckListData.length; i++) {
        itemData.CheckListData.push({...auditData.CheckListData[i], Id: 0});
      }
      const popAction = StackActions.pop(2);
      navigation.dispatch(popAction);
      navigation.navigate('AUDITNew', {auditData: itemData, type: type});
    }
    if (actionType === 'SAVE_ONLY') {
      const popAction = StackActions.pop(2);
      navigation.dispatch(popAction);
      navigation.navigate('AUDITList', {type: type});
    }
  };

  const onContractorRemarksPress = () => {
    let _auditData = {
      ...formValues,
      CheckListData: [],
    };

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
      _auditData.CheckListData.push(singleItem);

      if (
        singleItem.Answer === 'FAIL' &&
        (type === Enums.AUDIT_LIST_TYPE.DOWNLOADED_CONTRACTOR ||
          type === Enums.AUDIT_LIST_TYPE.REJECTED_CONTRACTOR)
      ) {
        Alert.alert(
          'Missing Details',
          `Can Not Select 'FAIL' At Question Number ${singleItem.SerialNo}`,
        );
        return;
      }
    }

    navigation.navigate('AUDITRemarks', {auditData: _auditData, type: type});
  };

  const getCheckListSuggestion = async () => {
    setIsDataLoading(true);
    const auditType =
      formValues?.AuditPlannerTypeId === 2 ? 'snag' : 'auditQT_V2';
    const displayData = [];
    const finalData = [];

    if (formValues.CheckListData === undefined || formValues.Id === 0) {
      let counter = 1;
      for (let i = 0; i < checkListGroupData.length; i++) {
        const data = await SuggestionService.GetAuditCheckListSuggestion(
          checkListGroupData[i].id,
          counter,
          auditType,
          formValues?.AuditPlannerTypeId,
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
      //  Get Checklist From Old Data
      let counter = 1;
      for (let i = 0; i < checkListGroupData.length; i++) {
        const checklistArray = formValues.CheckListData.filter(data => {
          return data.GroupId === checkListGroupData[i].id;
        })
          .map(data => {
            let _answer = data.Answer;
            if (data.Answer == true) {
              _answer = 'PASS';
            } else if (data.Answer == false) {
              _answer = 'FAIL';
            } else if (data.Answer == null) {
              _answer = 'NA';
            }
            return {
              Id: data.Id,
              SerialNo: counter++,
              ItemId: data.ItemId,
              ItemName: data.ItemName,
              ActivityId: data.ActivityId,
              GroupId: data.GroupId,
              GroupName: data.GroupName,
              Answer: _answer,
              Remarks: data.Remarks,
              PMCDescription: data.PMCDescription,
              ImagePath1: data.ImagePath1,
              ImagePath2: data.ImagePath2,
              ImagePath3: data.ImagePath3,
            };
          })
          .sort((a, b) => {
            return a.Id - b.Id;
          });
        displayData.push({
          title: checkListGroupData[i].title,
          data: [...checklistArray],
        });
      }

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

  console.log(checkListData);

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
    onContractorRemarksPress,
    onDownloadHistoricalDataPress,
    historicData,
  ];
}
