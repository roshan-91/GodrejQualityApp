import { useState } from 'react';
import { StackActions } from '@react-navigation/native';

import * as SqliteHelper from '../../../../utils/sqlite.utils';
import Enums from '../../../../constants/Enums';
import { Alert } from 'react-native';
import { isRejected } from '@reduxjs/toolkit';

export default function useAuditRemarks(route, navigation) {
    const { auditData: auditData, type } = route.params;

    const [isImageModelOpen, setIsImageModelOpen] = useState(false);
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [error, setError] = useState('');

    let freezeControls = true;
    if (type === Enums.AUDIT_LIST_TYPE.DOWNLOADED_CONTRACTOR || type === Enums.AUDIT_LIST_TYPE.REJECTED_CONTRACTOR) {
        freezeControls = false;
    }
    const [formValues, setFormValues] = useState({
        ...auditData,
        RootCause: {
            value: auditData?.RootCause || '',
            isValid: true,
        },
        CorrectiveAction: {
            value: auditData?.CorrectiveAction || '',
            isValid: true,
        },
        PreventiveAction: {
            value: auditData?.PreventiveAction || '',
            isValid: true,
        },
        ImagePathContractor: {
            value: auditData?.ImagePathContractor || '',
            isValid: true,
        },
        RejectionReason: {
            value: auditData?.RejectionReason || '',
            isValid: true,
        },
    });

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

    const onImageSelected = async (imageData) => {
        setFormValues((curInputs) => {
            return {
                ...curInputs,
                ImagePathContractor: {
                    value: imageData,
                    isValid: true,
                },
            };
        });
    };

    const onVerificationPress = async (IsRejected) => {
        if(IsRejected==1 && formValues.RejectionReason.value.length <2){
            Alert.alert("Enter valid rejection reason..")

        }else{
            Alert.alert('Confirm?', 'Are you sure ?', [
                {
                    text: 'Yes',
                    onPress: async () => {
                        //  Saving Data To Sqlite Database
                        let isAnyItemRejected = false;
                        for (const singleItem of formValues.CheckListData) {
                            if (singleItem.Answer === 'FAIL' || singleItem.Answer === 'NO') {
                                isAnyItemRejected = true;
                            }
                            if (singleItem.Answer === '' || singleItem.Answer === undefined || singleItem.Answer === null) {
                                Alert.alert('Missing Details', `Please Select Data At Question Number ${singleItem.SerialNo}`);
                                return;
                            }
                            if (
                                (singleItem.Answer === 'FAIL' || singleItem.Answer === 'NO') &&
                                (singleItem.PMCDescription === '' ||
                                    singleItem.PMCDescription === null ||
                                    singleItem.PMCDescription === undefined)
                            ) {
                                Alert.alert('Missing Details', `Enter Rejection Details At Question Number ${singleItem.SerialNo}`);
                                return;
                            }
                        }
    
                        if (IsRejected === 0 && isAnyItemRejected === true) {
                            Alert.alert('Validation Error', `One Or More Checklist Items Is Fail So You can Not Approve.`);
                            return;
                        }
    
                        const auditData = {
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
                            RootCause: formValues.RootCause.value.trim(),
                            CorrectiveAction: formValues.CorrectiveAction.value.trim(),
                            PreventiveAction: formValues.PreventiveAction.value.trim(),
                            ImagePathContractor: formValues.ImagePathContractor.value.trim(),
                            CheckListData: formValues.CheckListData,
                            PlannerId: formValues.PlannerId
                        };
                        //  Saving Data To Sqlite Database
                        setIsDataLoading(true);
                        await SqliteHelper.saveAudit_Master(auditData)
                            .then(async (result) => {
                                let masterId = result.insertId;
                                if (formValues.Id > 0) {
                                    masterId = formValues.Id;
                                }
                                for (let i = 0; i < auditData.CheckListData.length; i++) {
                                    await SqliteHelper.saveAudit_Child(auditData.CheckListData[i], masterId)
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
                            });
    
                        await SqliteHelper.updateAuditRejectionData(IsRejected, formValues.RejectionReason.value, formValues.Id)
                            .then(async (result) => {})
                            .catch((error) => {
                                console.log(error);
                                setError(error);
                            })
                            .finally((data) => {
                                setIsDataLoading(false);
                                console.log('Approval Data Updated');
                            });
                        // const popAction = StackActions.pop(4);
                        // navigation.dispatch(popAction);
                        navigation.navigate('AUDITList', { type: Enums.AUDIT_LIST_TYPE.PENDING_VERIFICATION_PMC });
                    },
                },
                {
                    text: 'No',
                },
            ]);

        }

       
        
    };

    const onSavePress = async () => {
        // Validation
        const rootCauseIsValid = formValues.RootCause.value.trim().length > 1;
        const correctiveActionIsValid = formValues.CorrectiveAction.value.trim().length > 1;
        const preventiveActionIsValid = formValues.PreventiveAction.value.trim().length > 1;

        if (!rootCauseIsValid || !correctiveActionIsValid || !preventiveActionIsValid) {
            setFormValues((curInputs) => {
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
                };
            });
            //console.log(formValues);
            return;
        }

        const _auditData = {
            Id: auditData.Id,
            RootCause: formValues.RootCause.value.trim(),
            CorrectiveAction: formValues.CorrectiveAction.value.trim(),
            PreventiveAction: formValues.PreventiveAction.value.trim(),
            ImagePathContractor: formValues.ImagePathContractor.value.trim(),
        };
     
        //  Saving Data To Sqlite Database
        setIsDataLoading(true);
        await SqliteHelper.updateAuditContractorRemarks(_auditData)
            .then(async (result) => {
                //console.log(result);
                for (let i = 0; i < auditData.CheckListData.length; i++) {
                    await SqliteHelper.saveAudit_Child(auditData.CheckListData[i], _auditData.Id)
                        .then(async (result) => {})
                        .catch((error) => {
                            console.log('ERROR : ', error);
                            setError(error);
                        });
                }
            })
            .catch((error) => {
                setError(error.toString());
            })
            .finally(() => {
                setIsDataLoading(false);
            });
        // const popAction = StackActions.pop(4);
        // navigation.dispatch(popAction);
        navigation.navigate('AUDITList', { type: type });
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
        onVerificationPress,
    ];
}
