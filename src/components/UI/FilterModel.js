import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  ActivityIndicator,
  TouchableWithoutFeedback,
  ScrollView,
  TouchableOpacity,
} from 'react-native'
import {useEffect, useState, useRef, useCallback} from 'react'
import GlobalStyle from '../../constants/GlobalStyle'

import PrimaryButton from './PrimaryButton'

import * as UIHelper from './../../utils/uiHelper.utils'
import PrimaryDropdown from './PrimaryDropdown'
import * as SuggestionService from './../../services/Suggestion.service'
import PrimaryDatePicker from './PrimaryDatePicker'
import {stringInputValidator} from '../Logical_Part/Logical_part'
import Modal from 'react-native-modal'

import PrimaryText from './PrimaryText'

import {colors} from '../../utils/theme'
import {useDispatch, useSelector} from 'react-redux'
import {resetFilterState, updateFilterState} from '../../store/filter.store'

export default function FilterModel ({
  isVisible,
  onSavePressed,
  onClosePressed,

  activityComboDataDefault = [],
  afterSelectData,
  upcomingAuditModal,
}) {
  const dispatch = useDispatch()
  const defaultValues = useSelector(state => state.FilterStore)

  const [isDataLoading, setIsDataLoading] = useState(false)
  const [error, setError] = useState('')
  const [projectComboData, setProjectComboData] = useState([])
  const [phaseComboData, setPhaseComboData] = useState([])
  const [towerComboData, setTowerComboData] = useState([])
  const [floorComboData, setFloorComboData] = useState([])
  const [flatComboData, setFlatComboData] = useState([])
  const [contractorComboData, setContractorComboData] = useState([])
  const [activityComboData, setActivityComboData] = useState([])

  const [formValues, setFormValues] = useState({
    EntryDate: '',
    filterStatus: defaultValues.FilterStatus || false,
    Project: {
      value: {
        Id: defaultValues?.ProjectId || 0,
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
        Name: defaultValues?.FlatName || '',
      },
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
  })

  useEffect(() => {
    if (afterSelectData) {
      setFormValues({
        ...formValues,
        Project: {
          value: {
            Id: afterSelectData?.ProjectId || 0,
            Name: afterSelectData.ProjectName || '',
          },
          isValid: true,
        },
        Phase: {
          value: {
            Id: afterSelectData.PhaseId || 0,
            Name: afterSelectData.PhaseName || '',
          },
          isValid: true,
        },
        Tower: {
          value: {
            Id: afterSelectData.TowerId || 0,
            Name: afterSelectData.TowerName || '',
          },
          isValid: true,
        },
        Floor: {
          value: {
            Id: afterSelectData.FloorId || 0,
            Name: afterSelectData.FloorName || '',
          },
          isValid: true,
        },
        Flat: {
          value: {
            Id: afterSelectData.FlatId || 0,
            Name: afterSelectData.FlatName || '',
          },
          isValid: true,
        },
        Contractor: {
          value: {
            Id: afterSelectData.ContractorId || 0,
            Name: afterSelectData.ContractorName || '',
          },
          isValid: true,
        },
        Activity: {
          value: {
            Id: afterSelectData.ActivityId || 0,
            Name: afterSelectData.ActivityName || '',
          },
          isValid: true,
        },
        filterStatus: afterSelectData.FilterStatus || false,
      })
    }
  }, [afterSelectData])

  const onCancelPress = () => {
    onClosePressed()
    return
  }

  const onSavePress = async () => {
    const isProjectIdValid =
      formValues.Project.value.Id !== undefined &&
      formValues.Project.value.Id !== 0 &&
      formValues.Project.value.Id !== ''

    const isEntryDateValid = stringInputValidator(formValues.EntryDate)

    const updatedFilterStatus = isProjectIdValid || isEntryDateValid

    const payload = {
      ProjectId: formValues.Project.value.Id,
      ProjectName: formValues.Project.value.Name.trim(),
      PhaseId: formValues.Phase.value.Id,
      PhaseName: formValues.Phase.value.Name.trim(),
      TowerId: formValues.Tower.value.Id,
      TowerName: formValues.Tower.value.Name.trim(),
      FloorId: formValues.Floor.value.Id,
      FloorName: formValues.Floor.value.Name.trim(),
      FlatId: formValues.Flat.value.Id,
      FlatName: formValues.Flat.value.Name.trim(),
      ContractorId: formValues.Contractor.value.Id,
      ContractorName: formValues.Contractor.value.Name.trim(),
      ActivityId: formValues.Activity.value.Id,
      ActivityName: formValues.Activity.value.Name.trim(),
      FilterStatus: updatedFilterStatus,
      EntryDate: formValues.EntryDate,
    }

    dispatch(updateFilterState(payload))

    onSavePressed(payload)
    setFormValues({
      ...formValues,
      filterStatus: updatedFilterStatus,
    })
  }

  async function onItemSelected (inputIdentifier, enteredValue) {
    console.log(enteredValue.id, ' = ', enteredValue.title)

    setFormValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: {
            Id: enteredValue ? enteredValue.id : '',
            // Name: enteredValue ? enteredValue.title : "",
            Name: enteredValue.title,
          },
          isValid: true,
        },
      }
    })
  }

  const getInitialComboSuggestions = async () => {
    setIsDataLoading(true)
    setProjectComboData(await SuggestionService.GetProjectSuggestion())
    const payload = {
      ProjectId: formValues.Project.value.Id,
      ProjectName: formValues.Project.value.Name.trim(),
      PhaseId: formValues.Phase.value.Id,
      PhaseName: formValues.Phase.value.Name.trim(),
      TowerId: formValues.Tower.value.Id,
      TowerName: formValues.Tower.value.Name.trim(),
      FloorId: formValues.Floor.value.Id,
      FloorName: formValues.Floor.value.Name.trim(),
      FlatId: formValues.Flat.value.Id,
      FlatName: formValues.Flat.value.Name.trim(),
      ContractorId: formValues.Contractor.value.Id,
      ContractorName: formValues.Contractor.value.Name.trim(),
      ActivityId: formValues.Activity.value.Id,
      ActivityName: formValues.Activity.value.Name.trim(),
      FilterStatus: formValues.filterStatus,
      EntryDate: formValues.EntryDate,
    }
    onSavePressed(payload)

    //setMasterLocationComboData(await SuggestionService.GetLocationSuggestion());
    setIsDataLoading(false)
  }

  const getDependingComboSuggestions = async () => {
    //setIsDataLoading(true);
    setPhaseComboData(
      await SuggestionService.GetPhaseSuggestion(formValues.Project.value.Id),
    )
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
    //setIsDataLoading(false);
  }

  // Getting Combo Box Suggestion As Per Selection
  useEffect(() => {
    getDependingComboSuggestions()
  }, [
    formValues.Project.value.Id,
    formValues.Phase.value.Id,
    formValues.Tower.value.Id,
    formValues.Floor.value.Id,
  ])

  async function getActivitySuggestions () {
    setActivityComboData(await SuggestionService.GetActivitySuggestionForWIR())
  }

  useEffect(() => {
    //console.log('Activities Passed : ', activityComboDataDefault.length, ' : ', activityComboDataDefault);
    if (activityComboDataDefault.length === 0) {
      getActivitySuggestions()
    } else {
      setActivityComboData(activityComboDataDefault)
    }
  }, [activityComboDataDefault])

  async function getAsyncDetails () {
    await getInitialComboSuggestions()

    // await getDependingComboSuggestions()
  }

  // Initially Get All The Suggestions
  useEffect(() => {
    getAsyncDetails()
  }, [])

  const onDatePicked = date => {
    setFormValues(prevFormValues => ({
      ...prevFormValues,
      EntryDate: date,
    }))
  }

  if (isDataLoading) {
    if (isDataLoading) {
      return (
        <View style={styles.loader}>
          <ActivityIndicator size={80} color={GlobalStyle.Colors.Accent} />
          <Text style={styles.loaderText}>Loading Data...</Text>
        </View>
      )
    }
  }

  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={{...styles.loaderText, color: GlobalStyle.Colors.Error}}>
          Error : {error.toString()}
        </Text>
      </View>
    )
  }
  let mainContent = (
    <ScrollView
      showsVerticalScrollIndicator={false}
      alwaysBounceVertical={true}
      scrollsToTop
      style={styles.modalView}>
      <PrimaryDropdown
        label='Project'
        data={projectComboData}
        noDataFoundText='No Projects Available'
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Project.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, 'Project')}
        onClearHandler={onItemSelected.bind(this, 'Project')}
        selectedText={afterSelectData?.ProjectName}
      />

      <PrimaryDropdown
        label='Phase'
        data={phaseComboData}
        noDataFoundText='Select Valid Project'
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Phase.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, 'Phase')}
        onClearHandler={onItemSelected.bind(this, 'Phase')}
        selectedText={afterSelectData?.PhaseName}
      />
      <PrimaryDropdown
        label='Tower'
        data={towerComboData}
        noDataFoundText='Select Valid Phase'
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Tower.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, 'Tower')}
        onClearHandler={onItemSelected.bind(this, 'Tower')}
        selectedText={afterSelectData?.TowerName}
      />

      <PrimaryDropdown
        label='Floor'
        data={floorComboData}
        noDataFoundText='Select Valid Phase'
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Floor.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, 'Floor')}
        onClearHandler={onItemSelected.bind(this, 'Floor')}
        selectedText={afterSelectData?.FloorName}
      />

      <PrimaryDropdown
        label='Flat'
        data={flatComboData}
        noDataFoundText='Select Valid Floor'
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Flat.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, 'Flat')}
        onClearHandler={onItemSelected.bind(this, 'Flat')}
        selectedText={afterSelectData?.FlatName}
      />

      <PrimaryDropdown
        label='Contractor'
        data={contractorComboData}
        noDataFoundText='Select Valid Project'
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(
          formValues.Contractor.value,
        )}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, 'Contractor')}
        onClearHandler={onItemSelected.bind(this, 'Contractor')}
        selectedText={afterSelectData?.ContractorName}
      />
      <PrimaryDropdown
        label='Activity'
        data={activityComboData}
        noDataFoundText='Select Valid Contractor'
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(
          formValues.Activity.value,
        )}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, 'Activity')}
        onClearHandler={onItemSelected.bind(this, 'Activity')}
        selectedText={afterSelectData?.ActivityName}
      />
      <PrimaryButton
        title='Filter Data'
        buttonStyles={styles.button}
        textStyles={{
          color: GlobalStyle.Colors.Secondary,
          fontFamily: 'open-sans',
        }}
        onPress={onSavePress}
      />
    </ScrollView>
  )

  if (upcomingAuditModal) {
    mainContent = (
      <View style={styles.modalView}>
        <View style={{width: '100%'}}>
          <PrimaryDatePicker
            label='Select Date'
            dateMode='date'
            // disabled={freezeControls}
            defaultValue={formValues.EntryDate}
            onDatePicked={onDatePicked}
            // invalid={!formValues?.ClosureDate?.isValid}
            labelText={'Select date'}
            selectedText={afterSelectData?.EntryDate}
          />
        </View>
        <PrimaryDropdown
          label='Project'
          data={projectComboData}
          noDataFoundText='No Projects Available'
          disabled={false}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Project.value,
          )}
          invalid={false}
          onSelectHandler={onItemSelected.bind(this, 'Project')}
          onClearHandler={onItemSelected.bind(this, 'Project')}
          selectedText={afterSelectData?.ProjectName}
        />

        <PrimaryDropdown
          label='Phase'
          data={phaseComboData}
          noDataFoundText='Select Valid Project'
          disabled={false}
          selectedItem={UIHelper.convertToDropdownValue(formValues.Phase.value)}
          invalid={false}
          onSelectHandler={onItemSelected.bind(this, 'Phase')}
          onClearHandler={onItemSelected.bind(this, 'Phase')}
          selectedText={afterSelectData?.PhaseName}
        />
        <PrimaryDropdown
          label='Tower'
          data={towerComboData}
          noDataFoundText='Select Valid Phase'
          disabled={false}
          selectedItem={UIHelper.convertToDropdownValue(formValues.Tower.value)}
          invalid={false}
          onSelectHandler={onItemSelected.bind(this, 'Tower')}
          onClearHandler={onItemSelected.bind(this, 'Tower')}
          selectedText={afterSelectData?.TowerName}
        />

        <PrimaryButton
          title='Filter Data'
          buttonStyles={styles.button}
          textStyles={{
            color: GlobalStyle.Colors.Secondary,
            fontFamily: 'open-sans',
          }}
          onPress={onSavePress}
        />
      </View>
    )
  }

  const handleRemoveFilter = () => {
    const payload = {
      ProjectId: 0,
      ProjectName: '',
      PhaseId: 0,
      PhaseName: '',
      TowerId: 0,
      TowerName: '',
      FloorId: 0,
      FloorName: '',
      FlatId: 0,
      FlatName: '',
      ContractorId: 0,
      ContractorName: '',
      ActivityId: 0,
      ActivityName: '',
      FilterStatus: false,
      EntryDate: '',
    }

    dispatch(resetFilterState())

    setFormValues({
      ...formValues,
      Project: {value: {Id: 0, Name: ''}},
      Phase: {value: {Id: 0, Name: ''}},
      Tower: {value: {Id: 0, Name: ''}},
      Floor: {value: {Id: 0, Name: ''}},
      Flat: {value: {Id: 0, Name: ''}},
      Contractor: {value: {Id: 0, Name: ''}},
      Activity: {value: {Id: 0, Name: ''}},
      EntryDate: '',
      filterStatus: false,
    })
    onSavePressed(payload)
    onClosePressed()
  }

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onCancelPress}
      style={styles.modal}
      animationIn='bounceInUp'
      animationOut='bounceOutDown'
      useNativeDriver={true}>
      <TouchableWithoutFeedback>
        <View style={styles.modelContainer}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-end',
              alignSelf: 'flex-end',
            }}>
            <TouchableOpacity style={styles.topCard} onPress={onSavePress}>
              <PrimaryText isSemiBold isWhite>
                Apply
              </PrimaryText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.topCard}
              onPress={handleRemoveFilter}>
              <PrimaryText isSemiBold isWhite>
                Remove
              </PrimaryText>
            </TouchableOpacity>
          </View>

          {mainContent}
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  topCard: {
    backgroundColor: colors.pri,
    paddingVertical: 4,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    marginLeft: 4,
  },
  modelContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    alignItems: 'center',
  },
  modalView: {
    backgroundColor: GlobalStyle.Colors.Secondary,
    borderRadius: 10,
    height: '70%',

    width: '100%',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    borderRadius: 10,
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
  },
  button: {
    marginTop: 5,
    marginBottom: 5,
    borderRadius: 4,
    width: '80%',
    alignSelf: 'center',
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
  },
  buttonRed: {
    backgroundColor: 'transparent',
    borderColor: GlobalStyle.Colors.Error,
  },
  buttonRedText: {
    color: GlobalStyle.Colors.Error,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: 'open-sans-bold',
    fontSize: 20,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
  },
  contents: {
    flex: 1,
    alignSelf: 'stretch',
  },
  box: {
    borderWidth: 0,
    flexShrink: 1,
    height: Dimensions.get('window').height,
    width: Dimensions.get('window').width - 75,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
})
