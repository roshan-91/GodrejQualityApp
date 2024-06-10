import React, { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { StackActions } from '@react-navigation/native';
 
import * as SqliteHelper from '../../../../utils/sqlite.utils';
import * as SuggestionService from '../../../../services/Suggestion.service';
import * as SnaggingDownloader from '../../../../services/SnaggingDownload.service';
import Enums from '../../../../constants/Enums';
import { GetData } from './../../../../store/LocalStorage';

export default function useSnaggingNewStep2(route, navigation) {
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [error, setError] = useState('');
    const [historicData, setHistoricData] = useState([]);

    //  To Store All The Combo Suggestion Data
    const [checkListDisplayData, setCheckListDisplayData] = useState([]);
    const [checkListData, setCheckListData] = useState([]);
    const [checkListGroupData, setCheckListGroupData] = useState([]);
    const [sessionData, setSessionData] = useState(null);

    const { formDataStep1, type } = route.params;

    let freezeControls = true;
    if (type === 0 || type === Enums.SNAGGING_LIST_TYPE.OFFLINE_ENTRY) {
        freezeControls = false;
    }

    const [formValues, setFormValues] = useState({
        ...formDataStep1,
    });

    console.log('formValues.HistoricData : ');
    console.log(formValues.HistoricData);

    const getCheckListGroupSuggestion = async () => {
        setIsDataLoading(true);
        setCheckListGroupData(await SuggestionService.GetCheckListGroupSuggestion(formDataStep1.Activity.value.Id, 'snag'));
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
                return prevData;
            });
        } else {
            console.log('====================================');
            console.log('QUESTION NOT FOUND AUDIT');
            console.log('====================================');
        }
    };

    const onDownloadHistoricalDataPress = async () => {
        console.log('formValues.OnlineDataId : ' + formValues.OnlineDataId);
        if (formValues.OnlineDataId > 0) {
            setIsDataLoading(true);
            const snaggingRequestResult = await getHistoricData(formValues.OnlineDataId);
            setIsDataLoading(false);
            if (snaggingRequestResult.success === false) {
                Alert.alert(
                    'Snagging Historic Data',
                    'Failed TO Download Snagging Historic Details : ' + snaggingRequestResult.errorMessage
                );
                return;
            }
            formValues.historicData = snaggingRequestResult.snagData;
            setHistoricData(snaggingRequestResult.snagData);
            console.log('Downloaded Historic Data');
        }
    };

    async function getHistoricData(snaggingData) {
        return await SnaggingDownloader.downloadHistoricalSnagData(snaggingData);
    }

    const onSavePress = async (actionType) => {
        // Validation

        for (const singleItem of checkListData) {
            if (singleItem.Answer === '' || singleItem.Answer === undefined || singleItem.Answer === null) {
                Alert.alert('Missing Details', `Please Select Data At Question Number ${singleItem.SerialNo}`);
                return;
            }
            if (
                singleItem.Answer === 'FAIL' &&
                (type === Enums.SNAGGING_LIST_TYPE.DOWNLOADED_CONTRACTOR || type === Enums.SNAGGING_LIST_TYPE.REJECTED_CONTRACTOR)
            ) {
                Alert.alert('Missing Details', `Can Not Select 'FAIL' At Question Number ${singleItem.SerialNo}`);
                return;
            }
        }

        setFormValues((curInputs) => {
            return {
                ...curInputs,
                checkListData: { ...checkListData },
            };
        });

        const snaggingData = {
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
        await SqliteHelper.saveSnagging_Master(snaggingData)
            .then(async (result) => {
                let masterId = result.insertId;
                if (formValues.Id > 0) {
                    masterId = formValues.Id;
                }
                for (let i = 0; i < snaggingData.CheckListData.length; i++) {
                    await SqliteHelper.saveSnagging_Child(snaggingData.CheckListData[i], masterId)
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
                ProjectID: snaggingData.ProjectID,
                ProjectName: snaggingData.ProjectName,
                PhaseId: snaggingData.PhaseId,
                PhaseName: snaggingData.PhaseName,
                TowerId: snaggingData.TowerId,
                TowerName: snaggingData.TowerName,
                FloorId: snaggingData.FloorId,
                FloorName: snaggingData.FloorName,
                FlatId: snaggingData.FlatId,
                FlatNo: snaggingData.FlatNo,
                //MasterLocationId: snaggingData.MasterLocationId,
                MasterLocation: snaggingData.MasterLocation,
                ContractorId: snaggingData.ContractorId,
                ContractorName: snaggingData.ContractorName,
                ActivityId: snaggingData.ActivityId,
                ActivityName: snaggingData.ActivityName,
                CheckListData: [],
            };

            for (let i = 0; i < snaggingData.CheckListData.length; i++) {
                itemData.CheckListData.push({ ...snaggingData.CheckListData[i], Id: 0 });
            }

            navigation.navigate('SNAGGINGNew', { snaggingData: itemData, type: type });
        }
        if (actionType === 'SAVE_ONLY') {
            const popAction = StackActions.pop(2);
            navigation.dispatch(popAction);
            navigation.navigate('SNAGGINGList', { type: type });
        }
    };

    const onContractorRemarksPress = () => {
        let _snaggingData = {
            ...formValues,
            CheckListData: [],
        };

        for (const singleItem of checkListData) {
            if (singleItem.Answer === '' || singleItem.Answer === undefined || singleItem.Answer === null) {
                Alert.alert('Missing Details', `Please Select Data At Question Number ${singleItem.SerialNo}`);
                return;
            }
            _snaggingData.CheckListData.push(singleItem);
            if (
                singleItem.Answer === 'FAIL' &&
                (type === Enums.SNAGGING_LIST_TYPE.DOWNLOADED_CONTRACTOR || type === Enums.SNAGGING_LIST_TYPE.REJECTED_CONTRACTOR)
            ) {
                Alert.alert('Missing Details', `Can Not Select 'FAIL' At Question Number ${singleItem.SerialNo}`);
                return;
            }
        }

        navigation.navigate('SNAGGINGRemarks', { snaggingData: _snaggingData, type: type });
    };

    const getCheckListSuggestion = async () => {
        setIsDataLoading(true);
        const displayData = [];
        const finalData = [];

        if (formValues.CheckListData === undefined || formValues.Id === 0) {
            let counter = 1;
            for (let i = 0; i < checkListGroupData.length; i++) {
                const data = await SuggestionService.GetCheckListSuggestion(checkListGroupData[i].id, counter, 'snag');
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

    // useEffect(() => {
    //     async function getAsyncDetails() {
    //         
    //     }
    //     getAsyncDetails();
    // }, []);

    // Initially Get All The Suggestions
    useEffect(() => {
        async function getAsyncDetails() {
            setSessionData(await GetData('session'));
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
        onContractorRemarksPress,
        onDownloadHistoricalDataPress,
        historicData,
        sessionData
    ];
}
