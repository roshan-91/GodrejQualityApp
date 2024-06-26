import { useState, useEffect } from 'react';
import { StackActions } from '@react-navigation/native';

import * as SqliteHelper from '../../../../utils/sqlite.utils';
import * as SuggestionService from '../../../../services/Suggestion.service';
import * as PMCheckFailedDownload from '../../../../services/PMCheckFailedDownload.service';
import Enums from '../../../../constants/Enums';

export default function usePMCheckFailedNewStep2(route, navigation) {
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [isHistoryModelOpen, setIsHistoryModelOpen] = useState(false);
    const [error, setError] = useState('');
    const [historicalData, setHistoricalData] = useState(undefined);

    //  To Store All The Combo Suggestion Data
    const [NcComboData, setNCComboData] = useState([]);
    const [severityComboData, setSeverityComboData] = useState([]);
    const [natureOccurrenceComboData, setNatureOccurrenceComboData] = useState([]);

    const { formDataStep1, type } = route.params;

    const [isImageModelOpen, setIsImageModelOpen] = useState(false);

    let freezeControls = true;
    if (type === 0 || type === Enums.PMCHECKFAIL_LIST_TYPE.OFFLINE_ENTRY) {
        freezeControls = false;
    }

    const [formValues, setFormValues] = useState({
        ...formDataStep1,
    });

    const onHistoryPress = async () => {
        if (+formValues.OnlineDataId > 0) {
            setIsDataLoading(true);
            const ncRequestResult = await getHistoricData(formValues.OnlineDataId);
            setIsDataLoading(false);
            if (ncRequestResult.success === false) {
                Alert.alert('NC Historic Data', 'Failed TO Download NC Historic Details : ' + ncRequestResult.errorMessage);
                return;
            }
            //formValues.historicData = ncRequestResult.ncData;
            setHistoricalData(ncRequestResult.ncData);
        }
        setIsHistoryModelOpen(true);
    };

    async function getHistoricData(ncId) {
        return await PMCheckFailedDownload.downloadHistoricalPMCheckFailData(ncId);
        return undefined;
    }

    function onItemSelected(inputIdentifier, enteredValue) {
        setFormValues((curInputs) => {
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
        setFormValues((curInputs) => {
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
            setFormValues((curInputs) => {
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
            setFormValues((curInputs) => {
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
            setFormValues((curInputs) => {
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
        navigation.navigate('PMCheckFailedRemarks', { ncData: ncData, type: type });
    };

    const onSavePress = async (actionType) => {
        // Validation
        const ncIsValid = formValues.NC.value.Name.trim().length > 1;
        const severityOfNCIsValid = formValues.SeverityOfNC.value.Name.trim().length > 1;
        const natureOfOccurrenceIsValid = formValues.NatureOfOccurrence.value.Name.trim().length > 1;
        const commentsIsValid = formValues.Comments.value.trim().length > 1;
        const closureDateIsValid = formValues.ClosureDate.value.trim().length > 1;

        if (!ncIsValid || !severityOfNCIsValid || !natureOfOccurrenceIsValid || !commentsIsValid || !closureDateIsValid) {
            setFormValues((curInputs) => {
                return {
                    ...curInputs,
                    NC: {
                        value: curInputs.NC.value,
                        isValid: ncIsValid,
                    },
                    SeverityOfNC: {
                        value: curInputs.SeverityOfNC.value,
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
            //console.log(formValues);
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
            SeverityId: formValues.SeverityOfNC.value.Id,
            SeverityName: formValues.SeverityOfNC.value.Name,
            NatureOfOccurrenceId: formValues.NatureOfOccurrence.value.Id,
            NatureOfOccurrenceName: formValues.NatureOfOccurrence.value.Name,
            NCComments: formValues.Comments.value.trim(),
            ClosureDate: formValues.ClosureDate.value,
            ImagePath: formValues.ImagePath.value,
            ImagePath2: formValues.ImagePath2.value,
            ImagePath3: formValues.ImagePath3.value,
        };

        //  Saving Data To Sqlite Database

        // =========== NOT NEEDED SINCE IT IS CREATED AT SERVER SIDE

        // setIsDataLoading(true);
        // await SqliteHelper.saveNC(ncData)
        //     .then((result) => {
        //         //console.log(result);
        //     })
        //     .catch((error) => {
        //         setError(error);
        //     })
        //     .finally(() => {
        //         setIsDataLoading(false);
        //     });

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

            navigation.navigate('PMCheckFailedNew', { ncData: itemData, type: type });
        }
        if (actionType === 'SAVE_ONLY') {
            const popAction = StackActions.pop(2);
            navigation.dispatch(popAction);
            navigation.navigate('PMCheckFailedList', { type: Enums.PMCHECKFAIL_LIST_TYPE.OFFLINE_ENTRY });
        }
    };

    const getInitialComboSuggestions = async () => {
        setIsDataLoading(true);
        setNCComboData(await SuggestionService.GetNCSuggestion(formValues.Activity.value.Id));
        setSeverityComboData(await SuggestionService.GetSeveritySuggestion());
        setNatureOccurrenceComboData(await SuggestionService.GetNatureOccurrenceSuggestion());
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
        historicalData
    ];
}
