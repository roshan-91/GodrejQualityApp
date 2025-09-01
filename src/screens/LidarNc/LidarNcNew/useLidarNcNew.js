import {useCallback, useEffect, useState} from 'react';
import * as SuggestionService from './../../../services/Suggestion.service';
import {RouteName} from '../../../constants/RouteName';
import Enums from '../../../constants/Enums';

export default function useLidarNcNew(route, navigation) {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [contractorComboData, setContractorComboData] = useState([]);
  const [activityComboData, setActivityComboData] = useState([]);
  const [towerInchargeComboData, setTowerInchargeComboData] = useState([]);
  const {item, type} = route.params;

  let defaultValues = item;

  let freezeControls = true;
  if (type === 0 || type === Enums.LIDAR_NC_LIST_TYPE.LIDAR_VERIFICATION) {
    freezeControls = false;
  }

  const [formValues, setFormValues] = useState({
    Id: defaultValues?.liderNcId || 0,
    ...defaultValues,

    Project: {
      value: {
        Id: defaultValues?.projectId || 0,
        Name: defaultValues?.projectName || '',
      },
      isValid: true,
    },
    Phase: {
      value: {
        Id: defaultValues?.phaseId || 0,
        Name: defaultValues?.phaseName || '',
      },
      isValid: true,
    },
    Tower: {
      value: {
        Id: defaultValues?.towerId || 0,
        Name: defaultValues?.towerName || '',
      },
      isValid: true,
    },
    Floor: {
      value: {
        Id: defaultValues?.floorId || 0,
        Name: defaultValues?.floorName || '',
      },
      isValid: true,
    },
    Flat: {
      value: {
        Id: defaultValues?.flatId || 0,
        Name: defaultValues?.flatName || '',
      },
      isValid: true,
    },
    MasterLocation: {
      value: defaultValues?.location || '',
      isValid: true,
    },
    Contractor: {
      value: {
        Id: defaultValues?.contractorId || 0,
        Name: defaultValues?.contractorName || '',
      },
      isValid: true,
    },
    Activity: {
      value: {
        Id: defaultValues?.activityId || 0,
        Name: defaultValues?.activityName || '',
      },
      isValid: true,
    },
    TowerIncharge: {
      value: {
        Id: defaultValues?.towerInchargeId || 0,
        Name: defaultValues?.towerIncharge || '',
      },
      isValid: true,
    },
    NC: {
      value: {
        Id: defaultValues?.NCId || 0,
        Name: defaultValues?.ncName || '',
      },
      isValid: true,
    },
    SeverityOfNC: {
      value: {
        Id: defaultValues?.SeverityId || 0,
        Name: defaultValues?.SeverityName || '',
      },
      isValid: true,
    },
    NatureOfOccurrence: {
      value: {
        Id: defaultValues?.ncNatureOfOccurId || 0,
        Name: defaultValues?.ncNatureOfOccur || '',
      },
      isValid: true,
    },
    Comments: {
      value: defaultValues?.ncComments || '',
      isValid: true,
    },
    ClosureDate: {
      value: defaultValues?.ncClosedDate || '',
      isValid: true,
    },
    ImagePath: {
      value: defaultValues?.ImagePath || '',
      isValid: true,
    },
    ImagePath2: {
      value: defaultValues?.ImagePath2 || '',
      isValid: true,
    },
    ImagePath3: {
      value: defaultValues?.ImagePath3 || '',
      isValid: true,
    },
  });

  async function onItemSelected(inputIdentifier, enteredValue) {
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

    // reset other inputs
    if (inputIdentifier === 'Project') {
      console.log('Project So Phase Reset.');
      setFormValues(curInputs => {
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
      setFormValues(curInputs => {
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
      setFormValues(curInputs => {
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
      setFormValues(curInputs => {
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

  const getInitialComboSuggestions = useCallback(async () => {
    try {
      setIsDataLoading(true);

      const [contractors, activities, towerIncharges] = await Promise.all([
        SuggestionService.GetContractorSuggestion_WIR(
          formValues?.Project?.value?.Id,
        ),
        SuggestionService.GetActivitySuggestion(),
        SuggestionService.GetEmployeeSuggestion(),
      ]);

      setContractorComboData(contractors);
      setActivityComboData(activities);
      setTowerInchargeComboData(towerIncharges);
    } catch (error) {
      console.error('Failed to fetch combo suggestions:', error);
    } finally {
      setIsDataLoading(false);
    }
  }, [formValues?.Project?.value?.Id]);

  const onNextPress = () => {
    // Validation
    const projectIsValid = formValues.Project.value.Name.trim().length > 1;
    const phaseIsValid = formValues.Phase.value.Name.trim().length > 1;
    const towerIsValid = formValues.Tower.value.Name.trim().length > 1;
    const floorIsValid = formValues.Floor.value.Name.trim().length > 1;
    const flatIsValid = formValues.Flat.value.Name.trim().length > 1;
    const masterLocationIsValid =
      formValues.MasterLocation.value.trim().length > 1;
    const contractorIsValid =
      formValues.Contractor.value.Name.trim().length > 1;
    const activityIsValid = formValues.Activity.value.Name.trim().length > 1;
    const towerInchargeIsValid =
      formValues.TowerIncharge.value.Name.trim().length > 1;

    if (
      // !projectIsValid ||
      // !phaseIsValid ||
      // !towerIsValid ||
      // !floorIsValid ||
      // !flatIsValid ||
      // !masterLocationIsValid ||
      !contractorIsValid ||
      !activityIsValid ||
      !towerInchargeIsValid
    ) {
      setFormValues(curInputs => {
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
          TowerIncharge: {
            value: curInputs.TowerIncharge.value,
            isValid: towerInchargeIsValid,
          },
        };
      });

      return;
    }

    navigation.navigate(RouteName.LidarNcNew_Step2, {
      formDataStep1: formValues,
      type: type,
    });
  };

  useEffect(() => {
    getInitialComboSuggestions();
  }, []);

  return [
    item,
    formValues,
    contractorComboData,
    activityComboData,
    towerInchargeComboData,
    freezeControls,
    onItemSelected,
    onNextPress,
  ];
}
