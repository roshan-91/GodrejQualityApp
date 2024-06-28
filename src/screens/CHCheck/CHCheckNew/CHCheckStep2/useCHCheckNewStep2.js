import React, { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { StackActions } from '@react-navigation/native';

import * as SqliteHelper from '../../../../utils/sqlite.utils';
import * as SuggestionService from '../../../../services/Suggestion.service';
import Enums from '../../../../constants/Enums';
import { handleError } from '../../../../utils/flashMsg';

export default function useCHCheckNewStep2(route, navigation) {
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [error, setError] = useState('');

    //  To Store All The Combo Suggestion Data
    const [checkListDisplayData, setCheckListDisplayData] = useState([]);
    const [checkListData, setCheckListData] = useState([]);
    const [checkListGroupData, setCheckListGroupData] = useState([]);

    const { formDataStep1, type } = route.params;

    let freezeControls = true;
    if (type === 0 || type === Enums.CHCHECK_LIST_TYPE.OFFLINE_ENTRY) {
        freezeControls = false;
    }

    const [formValues, setFormValues] = useState({
        ...formDataStep1,
    });

    const getCheckListGroupSuggestion = async () => {
        setIsDataLoading(true);
        setCheckListGroupData(await SuggestionService.GetCheckListGroupSuggestion(formDataStep1.Activity.value.Id, 'PMCK'));
        setIsDataLoading(false);
    };

    const updateCheckListData = (itemData) => {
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
            setCheckListData((prevData) => {
                prevData[index] = itemData;
                //console.log(prevData[index]);
                return prevData;
            });
        } else {
            console.log('====================================');
            console.log('QUESTION NOT FOUND CH Check');
            console.log('====================================');
        }
    };

    const onSavePress = async (actionType) => {
        // Validation

        for (const singleItem of checkListData) {
            if (singleItem.Answer === '' || singleItem.Answer === undefined || singleItem.Answer === null) {
                Alert.alert('Missing Details', `Please Select Data At Question Number ${singleItem.SerialNo}`);
                return;
            }
            if (
                singleItem.Answer === 'FAIL' &&
                (type === Enums.CHCHECK_LIST_TYPE.DOWNLOADED_CONTRACTOR || type === Enums.CHCHECK_LIST_TYPE.REJECTED_CONTRACTOR)
            ) {
                Alert.alert('Missing Details', `Can Not Select 'FAIL' At Question Number ${singleItem.SerialNo}`);
                return;
            }
            if( singleItem.Answer === 'FAIL' && singleItem?.ImagePath1 ==''){
        
                handleError('Error', `Image 1 is mandatory at each fail question's.`)
           
                
          
                return;
            }
        }

        setFormValues((curInputs) => {
            return {
                ...curInputs,
                checkListData: { ...checkListData },
            };
        });

        const chcheckData = {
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
        };

        //  Saving Data To Sqlite Database
        setIsDataLoading(true);
        await SqliteHelper.saveCHCheck_Master(chcheckData)
            .then(async (result) => {
                let masterId = result.insertId;
                if (formValues.Id > 0) {
                    masterId = formValues.Id;
                }
                for (let i = 0; i < chcheckData.CheckListData.length; i++) {
                    await SqliteHelper.saveCHCheck_Child(chcheckData.CheckListData[i], masterId)
                        .then(async (result) => {})
                        .catch((error) => {
                            console.log('ERROR : ', error);
                            setError(error);
                        });
                }
            })
            .catch((error) => {
                console.log(error);
                setError(error);
            })
            .finally((data) => {
                setIsDataLoading(false);
                console.log('All Data Saved');
            });
        if (actionType === 'SAVE_AND_NEW') {
            const popAction = StackActions.pop(2);
            navigation.dispatch(popAction);

            const itemData = {
                Id: 0,
                ProjectID: chcheckData.ProjectID,
                ProjectName: chcheckData.ProjectName,
                PhaseId: chcheckData.PhaseId,
                PhaseName: chcheckData.PhaseName,
                TowerId: chcheckData.TowerId,
                TowerName: chcheckData.TowerName,
                FloorId: chcheckData.FloorId,
                FloorName: chcheckData.FloorName,
                FlatId: chcheckData.FlatId,
                FlatNo: chcheckData.FlatNo,
                //MasterLocationId: auditData.MasterLocationId,
                MasterLocation: chcheckData.MasterLocation,
                ContractorId: chcheckData.ContractorId,
                ContractorName: chcheckData.ContractorName,
                ActivityId: chcheckData.ActivityId,
                ActivityName: chcheckData.ActivityName,
                CheckListData: [],
            };

            for (let i = 0; i < chcheckData.CheckListData.length; i++) {
                itemData.CheckListData.push({ ...chcheckData.CheckListData[i], Id: 0 });
            }

            navigation.navigate('CHCHECKNew', { chcheckData: itemData, type: type });
        }
        if (actionType === 'SAVE_ONLY') {
            const popAction = StackActions.pop(2);
            navigation.dispatch(popAction);
            navigation.navigate('CHCHECKList', { type: type });
        }
    };

    const getCheckListSuggestion = async () => {
        setIsDataLoading(true);
        const displayData = [];
        const finalData = [];
        
        if (formValues.CheckListData === undefined || formValues.Id === 0) {
            let counter = 1;
            for (let i = 0; i < checkListGroupData.length; i++) {
                const data = await SuggestionService.GetCheckListSuggestion(checkListGroupData[i].id, counter, 'PMCK');
                displayData.push({
                    title: checkListGroupData[i].title,
                    data: [...data],
                });
                data.forEach((element) => {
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
                const checklistArray = formValues.CheckListData.filter((data) => {
                    return data.GroupId === checkListGroupData[i].id;
                })
                    .map((data) => {
                        let _answer = data.Answer;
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
                        return a.ItemId - b.ItemId;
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
        //onContractorRemarksPress,
    ];
}
