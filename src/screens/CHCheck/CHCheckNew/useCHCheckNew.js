import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { StackActions } from '@react-navigation/native';
import * as SqliteHelper from '../../../utils/sqlite.utils';
import * as SuggestionService from '../../../services/Suggestion.service';
import Enums from '../../../constants/Enums';

export default function useCHCheckNew(route, navigation) {
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [error, setError] = useState(''); 

    //  To Store All The Combo Suggestion Data
    const [projectComboData, setProjectComboData] = useState([]);
    const [phaseComboData, setPhaseComboData] = useState([]); 
    const [towerComboData, setTowerComboData] = useState([]);
    const [floorComboData, setFloorComboData] = useState([]);
    const [flatComboData, setFlatComboData] = useState([]);
    const [masterLocationComboData, setMasterLocationComboData] = useState([]);
    const [contractorComboData, setContractorComboData] = useState([]);
    const [activityComboData, setActivityComboData] = useState([]);

    //  Getting Data From Navigation Parameters For Edit Form And Form Type
    const routeParams = route.params;
    let defaultValues = null;

    let type = 0;
    if (routeParams) {
        defaultValues = routeParams.CHcheckData;
        type = routeParams.type || 0;
    }

    let freezeControls = true;
    if (type === 0 || type === Enums.CHCHECK_LIST_TYPE.OFFLINE_ENTRY) {
        freezeControls = false;
    }

    const [formValues, setFormValues] = useState({
        Id: defaultValues?.Id || 0,
        ...defaultValues,
        Project: {
            value: {
                Id: defaultValues?.ProjectID || 0,
                Name: defaultValues?.ProjectName || '',
            },
            isValid: true,
        },
        Phase: {
            value: {
                Id: defaultValues?.PhaseId || 0,
                Name: defaultValues?.PhaseName || '',
            },
            isValid: true,
        },
        Tower: {
            value: {
                Id: defaultValues?.TowerId || 0,
                Name: defaultValues?.TowerName || '',
            },
            isValid: true,
        },
        Floor: {
            value: {
                Id: defaultValues?.FloorId || 0,
                Name: defaultValues?.FloorName || '',
            },
            isValid: true,
        },
        Flat: {
            value: {
                Id: defaultValues?.FlatId || 0,
                Name: defaultValues?.FlatNo || '',
            },
            isValid: true,
        },
        MasterLocation: {
            value: defaultValues?.MasterLocation || '',
            isValid: true,
        },
        Contractor: {
            value: {
                Id: defaultValues?.ContractorId || 0,
                Name: defaultValues?.ContractorName || '',
            },
            isValid: true,
        },
        Activity: {
            value: {
                Id: defaultValues?.ActivityId || 0,
                Name: defaultValues?.ActivityName || '',
            },
            isValid: true,
        },
    });

    async function onItemSelected(inputIdentifier, enteredValue) {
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

        // reset other inputs
        if (inputIdentifier === 'Project') {
            console.log('Project So Phase Reset.');
            setFormValues((curInputs) => {
                return {
                    ...curInputs,
                    Phase: {
                        value: {
                            Id: 0,
                            Name: '',
                        },
                        isValid: false,
                    },
                };
            });
            inputIdentifier = 'Phase';
        }

        if (inputIdentifier === 'Phase') {
            console.log('Phase So Tower Reset.');
            setFormValues((curInputs) => {
                return {
                    ...curInputs,
                    Tower: {
                        value: {
                            Id: 0,
                            Name: '',
                        },
                        isValid: false,
                    },
                };
            });
            inputIdentifier = 'Tower';
        }

        if (inputIdentifier === 'Tower') {
            console.log('Tower So Floor Reset.');
            setFormValues((curInputs) => {
                return {
                    ...curInputs,
                    Floor: {
                        value: {
                            Id: 0,
                            Name: '',
                        },
                        isValid: false,
                    },
                };
            });
            inputIdentifier = 'Floor';
        }

        if (inputIdentifier === 'Floor') {
            console.log('Floor So Flat Reset.');
            setFormValues((curInputs) => {
                return {
                    ...curInputs,
                    Flat: {
                        value: {
                            Id: 0,
                            Name: '',
                        },
                        isValid: false,
                    },
                };
            });
            inputIdentifier = 'Flat';
        }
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

    const onNextPress = async (actionType) => {
        // Validation
        const projectIsValid = formValues.Project.value.Name.trim().length > 1;
        const phaseIsValid = formValues.Phase.value.Name.trim().length > 1;
        const towerIsValid = formValues.Tower.value.Name.trim().length > 1;
        const floorIsValid = formValues.Floor.value.Name.trim().length > 1;
        const flatIsValid = formValues.Flat.value.Name.trim().length > 1;
        const masterLocationIsValid = formValues.MasterLocation.value.trim().length > 1;
        const contractorIsValid = formValues.Contractor.value.Name.trim().length > 1;
        const activityIsValid = formValues.Activity.value.Name.trim().length > 1;

        if (
            !projectIsValid ||
            !phaseIsValid ||
            !towerIsValid ||
            !floorIsValid ||
            !flatIsValid ||
            !masterLocationIsValid ||
            !contractorIsValid ||
            !activityIsValid
        ) {
            setFormValues((curInputs) => {
                return {
                    ...curInputs,
                    Project: {
                        value: curInputs.Project.value,
                        isValid: projectIsValid,
                    },
                    Phase: {
                        value: curInputs.Phase.value,
                        isValid: phaseIsValid,
                    },
                    Tower: {
                        value: curInputs.Tower.value,
                        isValid: towerIsValid,
                    },
                    Floor: {
                        value: curInputs.Floor.value,
                        isValid: floorIsValid,
                    },
                    Flat: {
                        value: curInputs.Flat.value,
                        isValid: flatIsValid,
                    },
                    MasterLocation: {
                        value: curInputs.MasterLocation.value,
                        isValid: masterLocationIsValid,
                    },
                    Contractor: {
                        value: curInputs.Contractor.value,
                        isValid: contractorIsValid,
                    },
                    Activity: {
                        value: curInputs.Activity.value,
                        isValid: activityIsValid,
                    },
                };
            });
            return;
        }
        navigation.navigate('CHCHECKNew_Step2', { formDataStep1: formValues, type: type });
    };

    const getInitialComboSuggestions = async () => {
        setIsDataLoading(true);

        const _projectData = [];
        let tempData = await SuggestionService.GetProjectSuggestion();
        tempData.forEach((element) => {
            _projectData.push({
                id: element.id,
                title: element.title.trim(),
            });
        });
        setProjectComboData(_projectData);
        //setProjectComboData(await SuggestionService.GetProjectSuggestion());

        setMasterLocationComboData(await SuggestionService.GetLocationSuggestion());
        setActivityComboData(await SuggestionService.GetActivitySuggestionForPMCheck());
        setIsDataLoading(false);
    };

    const getDependingComboSuggestions = async () => {
        //setIsDataLoading(true);
        let phaseFilter = await SuggestionService?.GetPhaseSuggestion(
            formValues?.Project?.value?.Id
          );
          phaseFilter = phaseFilter.filter((data) => data.discipline == false);
      
          if (phaseFilter.length == 0) {
            setPhaseComboData([]);
          } else {
            setPhaseComboData(phaseFilter);
          }
        setContractorComboData(await SuggestionService.GetContractorSuggestion_WIR(formValues.Project.value.Id));
        setTowerComboData(await SuggestionService.GetTowerSuggestion(formValues.Project.value.Id, formValues.Phase.value.Id));
        setFloorComboData(
            await SuggestionService.GetFloorSuggestion(
                formValues.Project.value.Id,
                formValues.Phase.value.Id,
                formValues.Tower.value.Id
            )
        );
        setFlatComboData(
            await SuggestionService.GetFlatSuggestion(
                formValues.Project.value.Id,
                formValues.Phase.value.Id,
                formValues.Tower.value.Id, 
                formValues.Floor.value.Id
            )
        ); 
        if (
            formValues.Project.value.Id &&
            formValues.Phase.value.Id &&
            formValues.Tower.value.Id
          ) {
            const region = await SuggestionService.GetGeoRegionSuggestion(
              formValues.Project.value.Id,
              formValues.Phase.value.Id,
              formValues.Tower.value.Id
            );
      
      
            setFormValues(prevValues => ({
              ...prevValues,
              GeoFenceRegion: region,
            }));
          }
        //setIsDataLoading(false);
    };

    // Getting Combo Box Suggestion As Per Selection
    useEffect(() => {
        getDependingComboSuggestions();
    }, [formValues.Project, formValues.Tower, formValues.Phase,formValues.Floor, formValues.Flat ]);

    // Initially Get All The Suggestions
    useEffect(() => {
        async function getAsyncDetails() {
            await getInitialComboSuggestions();
            await getDependingComboSuggestions();
        }
        getAsyncDetails();
    }, []);

    return [
        onNextPress,
        onItemSelected,
        formValues,
        projectComboData,
        phaseComboData,
        towerComboData,
        floorComboData,
        flatComboData,
        masterLocationComboData,
        contractorComboData,
        activityComboData,
        isDataLoading,
        error,
        freezeControls,
        onTextChanged,
        type
    ];
}
