import {useState, useEffect, React} from 'react'
import {Alert} from 'react-native'
import * as SuggestionService from './../../../services/Suggestion.service'
import Enums from './../../../constants/Enums'

export default function useWIRNew (route, navigation) {
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [error, setError] = useState('')

  //  To Store All The Combo Suggestion Data
  const [projectComboData, setProjectComboData] = useState([])
  const [phaseComboData, setPhaseComboData] = useState([])
  const [towerComboData, setTowerComboData] = useState([])
  const [floorComboData, setFloorComboData] = useState([])
  const [flatComboData, setFlatComboData] = useState([])
  const [masterLocationComboData, setMasterLocationComboData] = useState([])
  const [contractorComboData, setContractorComboData] = useState([])
  const [activityComboData, setActivityComboData] = useState([])
  const [towerInchargeComboData, setTowerInchargeComboData] = useState([])

  //  Getting Data From Navigation Parameters For Edit Form And Form Type
  const routeParams = route.params
  let defaultValues = null

  let type = 0
  if (routeParams) {
    defaultValues = routeParams.wirData
    type = routeParams.type || 0
  }

  let freezeControls = true
  if (type === 0 || type === Enums.WIR_LIST_TYPE.OFFLINE_ENTRY) {
    freezeControls = false
  }

  // console.log('====================================');
  // console.log('DEFAULT DATA : ', defaultValues.TowerInchargeName);
  // console.log('DEFAULT DATA : ', defaultValues.TowerInchargeId);
  // console.log('====================================');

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
    TowerIncharge: {
      value: {
        Id: defaultValues?.TowerInchargeId || 0,
        Name: defaultValues?.TowerInchargeName || '',
      },
      isValid: true,
    },
  })

  async function onItemSelected (inputIdentifier, enteredValue) {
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
      }
    })

    // reset other inputs
    if (inputIdentifier === 'Project') {
      console.log('Project So Phase Reset.')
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
        }
      })
      inputIdentifier = 'Phase'
    }

    if (inputIdentifier === 'Phase') {
      console.log('Phase So Tower Reset.')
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
        }
      })
      inputIdentifier = 'Tower'
    }

    if (inputIdentifier === 'Tower') {
      console.log('Tower So Floor Reset.')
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
        }
      })
      inputIdentifier = 'Floor'
    }

    if (inputIdentifier === 'Floor') {
      console.log('Floor So Flat Reset.')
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
        }
      })
      inputIdentifier = 'Flat'
    }
  }

  function onTextChanged (inputIdentifier, enteredValue) {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: enteredValue,
          isValid: true,
        },
      }
    })
  }

  const onNextPress = async () => {
    // Validation
    const projectIsValid = formValues.Project.value.Name.trim().length > 1
    const phaseIsValid = formValues.Phase.value.Name.trim().length > 1
    const towerIsValid = formValues.Tower.value.Name.trim().length > 1
    const floorIsValid = formValues.Floor.value.Name.trim().length > 1
    const flatIsValid = formValues.Flat.value.Name.trim().length > 1
    const masterLocationIsValid =
      formValues.MasterLocation.value.trim().length > 1
    const contractorIsValid = formValues.Contractor.value.Name.trim().length > 1
    const activityIsValid = formValues.Activity.value.Name.trim().length > 1
    const towerInchargeIsValid =
      formValues.TowerIncharge.value.Name.trim().length > 1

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
        }
      })
      return
    }

    // Validation For Activity
    const validationResult = await isValidActivitySequence()
    if (validationResult === false) {
      return
    }
    navigation.navigate('WIRNew_Step2', {
      formDataStep1: formValues,
      type: type,
    })
  }

  const isValidActivitySequence = async () => {
    let validationActivitieIds = [
      2228, 2230, 2273, 2275, 2301, 2305, 3283, 3284,
    ]
    const _activityId = +formValues.Activity.value.Id
    const _flatId = +formValues.Flat.value.Id
    const _projectId = +formValues.Project.value.Id

    let validationActivitySequence = [
      {
        No: 1,
        ActivityId: 2301,
        ActivityName: 'STRUCTURAL CONCRETE - POST POUR',
      },
      {
        No: 2,
        ActivityId: 3283,
        ActivityName: 'Electrical clearance - Post concrete checks',
      },
      {
        No: 3,
        ActivityId: 2228,
        ActivityName: 'AAC BLOCK MASONRY - PRE CHECKS',
      },
      {
        No: 4,
        ActivityId: 2230,
        ActivityName: 'AAC BLOCK MASONRY - POST CHECKS',
      },
      {
        No: 5,
        ActivityId: 3284,
        ActivityName: 'Electrical clearance - Post Blockwork checks',
      },
      {No: 6, ActivityId: 2273, ActivityName: 'GYPSUM PLASTER - PRE CHECKS'},
      {No: 7, ActivityId: 2275, ActivityName: 'GYPSUM PLASTER - POST CHECKS'},
      {No: 8, ActivityId: 2305, ActivityName: 'TILE FLOORING - PRE CHECKS'},
    ]

    if (type !== 0 && type !== Enums.WIR_LIST_TYPE.OFFLINE_ENTRY) {
      console.log(
        'No Need TO Validate Since It Is Not New Activity. ',
        _activityId,
        type,
      )
      return true
    }

    let skipActivities = []

    let projectData = await SuggestionService.GetProjectSuggestion()
    projectData = projectData.filter(allData => {
      return allData.id === _projectId
    })

    if (projectData.length === 0) {
      console.log(
        'Project Data Not Found So Not Validating Checklist. ',
        _projectId,
        type,
      )
      return true
    } else {
      if (
        projectData[0].checklistValidation.toString().toLowerCase().trim() !==
        'false'
      ) {
        console.log('IT IS FALSE SO REMOVING SOME ... ')
        validationActivitySequence = [
          {
            No: 1,
            ActivityId: 2301,
            ActivityName: 'STRUCTURAL CONCRETE - POST POUR',
          },
          {
            No: 2,
            ActivityId: 3283,
            ActivityName: 'Electrical clearance - Post concrete checks',
          },
          {
            No: 3,
            ActivityId: 2273,
            ActivityName: 'GYPSUM PLASTER - PRE CHECKS',
          },
          {
            No: 4,
            ActivityId: 2275,
            ActivityName: 'GYPSUM PLASTER - POST CHECKS',
          },
          {
            No: 5,
            ActivityId: 2305,
            ActivityName: 'TILE FLOORING - PRE CHECKS',
          },
        ]
        skipActivities.push(2228)
        skipActivities.push(2230)
        skipActivities.push(3284)
      }
    }

    //  Skip If Project Does Not Require Validation
    if (
      projectData[0].skipChecklistValidation.toString().toLowerCase().trim() !==
      'false'
    ) {
      //  No Need To Validate So Skipping Validations
      console.log(
        'No Need Of Validation For This Project Cause Param Is : . ',
        projectData[0].skipChecklistValidation.toString().toLowerCase().trim(),
        ', For Project : ',
        projectData[0].title,
        ', ID : ',
        projectData[0].id,
      )
      return true
    }

    if (validationActivitieIds.includes(_activityId) === false) {
      console.log('It Is Not Special Activity. ', _activityId)
      return true
    }

    if (skipActivities.includes(_activityId) === true) {
      console.log('Skipping Validation For This Activity. ', _activityId)
      return true
    }

    const pastWirDetails = await SuggestionService.GetWIRValidationData(_flatId)
    console.log('FINAL -> ', pastWirDetails)
    if (pastWirDetails === undefined) {
      if (validationActivitySequence[0].ActivityId === _activityId) {
        console.log('It Is First Activity So Go For It. ', _activityId)
        return true
      } else {
        console.log('Else Part.')
        Alert.alert(
          'Activity Sequence Not Correct',
          `You Can Only Select Activity : ${validationActivitySequence[0].ActivityName}.`,
        )
        return false
      }
    } else {
      const indexOfCurrentActivity = validationActivitySequence.findIndex(
        object => {
          return object.ActivityId === _activityId
        },
      )

      const indexOfPreviousActivity = validationActivitySequence.findIndex(
        object => {
          return object.ActivityId === pastWirDetails.activityId
        },
      )

      if (indexOfPreviousActivity + 1 != indexOfCurrentActivity) {
        if (validationActivitySequence[indexOfPreviousActivity + 1]) {
          Alert.alert(
            'Activity Sequence Not Correct',
            `You Can Only Select Activity : ${
              validationActivitySequence[indexOfPreviousActivity + 1]
                .ActivityName
            }.`,
          )
        } else {
          Alert.alert(
            'Activity Sequence Not Correct',
            `This Activity Is Already Performed.`,
          )
        }
        return false
      }
    }
    return true
  }

  const getInitialComboSuggestions = async () => {
    setIsDataLoading(true)

    const _projectData = []
    let tempData = await SuggestionService.GetProjectSuggestion()
    tempData.forEach(element => {
      _projectData.push({
        id: element.id,
        title: element.title.trim(),
      })
    })
    setProjectComboData(_projectData)

    //setProjectComboData(await SuggestionService.GetProjectSuggestion());
    setMasterLocationComboData(await SuggestionService.GetLocationSuggestion())
    setActivityComboData(await SuggestionService.GetActivitySuggestionForWIR())

    setTowerInchargeComboData(await SuggestionService.GetEmployeeSuggestion())
    setIsDataLoading(false)
  }

  const getDependingComboSuggestions = async () => {
    //setIsDataLoading(true);
    let phaseFilter = await SuggestionService?.GetPhaseSuggestion(
      formValues?.Project?.value?.Id,
    )
    phaseFilter = phaseFilter.filter(data => data.discipline == false)

    if (phaseFilter.length == 0) {
      setPhaseComboData([])
    } else {
      setPhaseComboData(phaseFilter)
    }
    setContractorComboData(
      await SuggestionService.GetContractorSuggestion_WIR(
        formValues.Project.value.Id,
      ),
    )
    setTowerComboData(
      await SuggestionService.GetTowerSuggestion(
        formValues.Project.value.Id,
        formValues.Phase.value.Id,
      ),
    )
    setFloorComboData(
      await SuggestionService.GetFloorSuggestion(
        formValues.Project.value.Id,
        formValues.Phase.value.Id,
        formValues.Tower.value.Id,
      ),
    )
    setFlatComboData(
      await SuggestionService.GetFlatSuggestion(
        formValues.Project.value.Id,
        formValues.Phase.value.Id,
        formValues.Tower.value.Id,
        formValues.Floor.value.Id,
      ),
    )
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
  }

  // Getting Combo Box Suggestion As Per Selection
  useEffect(() => {
    getDependingComboSuggestions()
  }, [formValues.Project, formValues.Phase, formValues.Tower, formValues.Floor])

  // Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails () {
      await getInitialComboSuggestions()
      await getDependingComboSuggestions()
    }
    getAsyncDetails()
  }, [])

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
    towerInchargeComboData,
    type,
  ]
}
