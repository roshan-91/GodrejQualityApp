import {useState, useEffect} from 'react';
import {GetData} from '../../../store/LocalStorage';
import * as SuggestionService from '../../../services/Suggestion.service';
import {
  ConvertToUserFormat,
  ConvertToUserFormatWithTime,
  convertTo12HourFormat,
  convertToISODate,
  formatTime,
  getMonthNumber,
  getWeekNumber,
  isDateIncludeInWeek,
  isTimeDifferenceGreaterThan30Minutes,
  validateEndTime,
} from '../../../utils/datetime.utils';
import * as PDReviewService from '../../../services/PDReview.service';
import {Alert} from 'react-native';
import {StackActions} from '@react-navigation/native';
import {RouteName} from '../../../constants/RouteName';
import Enums from '../../../constants/Enums';
import * as stringUtils from '../../../utils/string.utils';
import {handleError, handleSuccess} from '../../../utils/flashMsg';

export default function usePDReviewNew(route, navigation) {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [projectComboData, setProjectComboData] = useState([]);
  const [pdName, setPdName] = useState('');
  const [pdLeaveComboData, setPdLeaveComboData] = useState([]);
  const [attendeesComboData, setAttendeesComboData] = useState([]);
  const [monthNo, setMonthNo] = useState('');

  const routeParams = route.params;
  let status;

  if (routeParams) {
    defaultValues = routeParams?.pdReviewData;
    status = routeParams.status;
  }

  const [formValues, setFormValues] = useState({
    reviewId: defaultValues?.reviewId,
    pdId: defaultValues?.pdId,
    ...defaultValues,
    Project: {
      value: {
        Id: defaultValues?.projectId || 0,
        Name: defaultValues?.projectName || '',
      },
      isValid: true,
    },

    PDLeave: {
      value: {
        Id: defaultValues?.PDLeaveId || 0,
        Name: defaultValues?.PDLeave || 'No',
      },
      isValid: true,
    },
    EntryDate: {
      value: defaultValues?.reviewDate?.substring(0, 10) || '',
      isValid: true,
    },
    TargetQSI: {
      value: defaultValues.targetedQSI || '',
      isValid: true,
    },
    StartTime: {
      time: defaultValues?.startTime + '' || '',
      isValid: true,
    },
    EndTime: {
      time: defaultValues?.endTime + '' || '',
      isValid: true,
    },
    KeyAction: {
      value: defaultValues?.keyTakeaways || '',
      isValid: true,
    },
    FatalIssue: {
      value: defaultValues?.qualityIssuesDiscussed || '',
      isValid: true,
    },
    ProgressAction: {
      value: defaultValues?.progressOnIssue || '',
      isValid: true,
    },
    Attendees: {
      value: stringUtils.convertToArray() || '',
      isValid: true,
    },

    Comments: {
      value: defaultValues?.comments || '',
      isValid: true,
    },

    formFreezeControls: {
      TargetQSI: false,
      EntryDate: false,
      StartTime: false,
      EndTime: false,
      KeyAction: false,
      FatalIssue: false,
      ProgressAction: false,
      Attendees: false,
      Comments: false,
    },
  });

  useEffect(() => {
    if (formValues.PDLeave.value.Name === 'Yes') {
      setFormValues(curInputs => ({
        ...curInputs,
        formFreezeControls: {
          TargetQSI: true,

          StartTime: true,
          EndTime: true,
          KeyAction: true,
          FatalIssue: true,
          ProgressAction: true,
          Attendees: true,
          Comments: true,
          EntryDate: true,
        },

        TargetQSI: {
          value: '',
          isValid: true,
        },
        StartTime: {
          time: '',
          isValid: true,
        },
        EndTime: {
          time: '',
          isValid: true,
        },
        KeyAction: {
          value: '',
          isValid: true,
        },
        FatalIssue: {
          value: '',
          isValid: true,
        },
        ProgressAction: {
          value: '',
          isValid: true,
        },
        Attendees: {
          value: '',
          isValid: true,
        },
        Comments: {
          value: '',
          isValid: true,
        },
        EntryDate: {
          value: null,
          isValid: true,
        },
      }));

      const updatedEmployees = attendeesComboData.map(item => ({
        ...item,
        isSelected: false,
      }));
      setAttendeesComboData(updatedEmployees);
    } else {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          formFreezeControls: {
            ...curInputs.formFreezeControls,
            TargetQSI: false,
            EntryDate: false,
            StartTime: false,
            EndTime: false,
            KeyAction: false,
            FatalIssue: false,
            ProgressAction: false,
            Attendees: false,
            Comments: false,
          },
        };
      });
    }
  }, [formValues.PDLeave]);

  const onItemSelected = async (inputIdentifier, enteredValue) => {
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
  };

  function convertToISODate(dateStr) {
    const [day, month, year] = dateStr.split('-');
    return `${year}-${month}-${day}`;
  }

  const onDatePicked = date => {
    const dateIsValid = isDateIncludeInWeek(date, formValues.reviewId);

    if (dateIsValid) {
      setFormValues(prevFormValues => ({
        ...prevFormValues,
        EntryDate: {
          value: convertToISODate(date),
          isValid: true,
        },
      }));
    } else {
      setFormValues(prevFormValues => ({
        ...prevFormValues,
        EntryDate: {
          value: '',
          isValid: false,
        },
      }));
    }
  };

  function onTextChanged(inputIdentifier, enteredValue) {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: enteredValue,
          isValid: true,
        },
      };
    });
  }

  const onTimeSelect = (input, value) => {
    if (input === 'StartTime') {
      setFormValues(curInputs => ({
        ...curInputs,
        StartTime: {
          time: value,
          isValid: true,
        },
        EndTime: {
          time: '',
          isValid: true,
        },
        EndTimeError: '',
      }));
    } else {
      const validationForEndTime = validateEndTime(
        formValues.StartTime.time,
        value,
      );

      if (validationForEndTime) {
        setFormValues(curInputs => ({
          ...curInputs,
          EndTime: {
            time: value,
            isValid: true,
          },
          EndTimeError: '',
        }));
      } else {
        setFormValues(curInputs => ({
          ...curInputs,
          EndTime: {
            time: '',
            isValid: true,
          },
          EndTimeError: 'Select Right Time',
        }));
      }
    }
  };

  const onTapItem = id => {
    setAttendeesComboData(prevData => {
      const updatedData = prevData
        .map(item =>
          item.id === id ? {...item, isSelected: !item.isSelected} : item,
        )
        .sort((a, b) => Number(b.isSelected) - Number(a.isSelected));

      const selectedTitles = updatedData
        .filter(item => item.isSelected)
        .map(item => item); // Only save titles

      setFormValues(curInputs => ({
        ...curInputs,
        Attendees: {
          value: selectedTitles,
          isValid: true,
        },
      }));

      return updatedData;
    });
  };

  const onUploadPress = async actionType => {
    const serverDate = await PDReviewService.GetServerDateForPd();

    const serverTimeMatch = await isTimeDifferenceGreaterThan30Minutes(
      serverDate.serverDate,
    );
    if (serverTimeMatch) {
      Alert.alert(
        'Time Error',
        'The time on your device seems to be mismatched with the server. Please update your date and time settings.',
      );
      return;
    }
    // Validation
    if (formValues.PDLeave.value.Name == 'Yes') {
      const projectIsValid = formValues.Project.value.Name.trim().length > 1;

      if (!projectIsValid) {
        setFormValues(curInputs => {
          return {
            ...curInputs,
            Project: {
              value: curInputs?.Project?.value,
              isValid: projectIsValid,
            },
          };
        });
        Alert.alert(
          'Invalid Details',
          'Please enter valid details or Fill all details.',
        );
        return;
      }
    } else {
      let qsiIsValid = true;
      if (formValues.reviewId < 2) {
        qsiIsValid = formValues?.TargetQSI?.value?.trim().length > 1;
      }

      const projectIsValid =
        formValues?.Project?.value?.Name?.trim().length > 1;

      const entryIsValid = formValues?.EntryDate?.value?.length > 1;
      const startTimeValid = formValues?.StartTime?.time?.trim().length > 1;
      const endTimeValid = formValues?.EndTime?.time?.trim().length > 1;
      const keyActionIsValid = formValues?.KeyAction?.value?.trim().length > 1;
      const FatalIssueIsValid =
        formValues?.FatalIssue?.value?.trim().length > 1;
      const ProgressActionIsValid =
        formValues?.ProgressAction?.value?.trim().length > 1;
      const AttendeesIsValid = formValues?.Attendees?.value?.length > 0;

      if (
        !projectIsValid ||
        !entryIsValid ||
        !startTimeValid ||
        !endTimeValid ||
        !keyActionIsValid ||
        !FatalIssueIsValid ||
        !ProgressActionIsValid ||
        !AttendeesIsValid
      ) {
        setFormValues(curInputs => {
          return {
            ...curInputs,
            Project: {
              value: curInputs?.Project?.value,
              isValid: projectIsValid,
            },
            TargetQSI: {
              value: curInputs?.TargetQSI?.value,
              isValid: qsiIsValid,
            },
            EntryDate: {
              value: curInputs?.EntryDate?.value,
              isValid: entryIsValid,
            },
            StartTime: {
              time: curInputs?.StartTime?.time,
              isValid: startTimeValid,
            },
            EndTime: {
              time: curInputs?.EndTime?.time,
              isValid: endTimeValid,
            },
            KeyAction: {
              value: curInputs?.KeyAction?.value,
              isValid: keyActionIsValid,
            },
            FatalIssue: {
              value: curInputs?.FatalIssue?.value,
              isValid: FatalIssueIsValid,
            },
            ProgressAction: {
              value: curInputs?.ProgressAction?.value,
              isValid: ProgressActionIsValid,
            },
            Attendees: {
              value: curInputs?.Attendees?.value,
              isValid: AttendeesIsValid,
            },
          };
        });
        Alert.alert(
          'Invalid Details',
          'Please enter valid details or Fill all details.',
        );

        return;
      }
    }

    // new entry

    const PDReviewData = await PDReviewService.savePDReviewDetails(formValues);

    if (PDReviewData.success) {
      handleSuccess('Success', 'Succefully added review.');
      const popAction = StackActions.pop(2);
      navigation.dispatch(popAction);

      navigation.navigate(RouteName.PDProjectList, {type: 1});
    } else {
      handleError('Error', uploadReviewItems.errorMessage);
    }
  };

  const handleNames = item => {};

  const getInitialComboSuggestions = async () => {
    try {
      setIsDataLoading(true);

      const sessionData = await GetData('session');
      setPdName(sessionData.UserName);

      setPdLeaveComboData([
        {id: 0, title: 'No'},
        {id: 1, title: 'Yes'},
      ]);

      const monthNos = await getMonthNumber(formValues.reviewId);
      setMonthNo(monthNos);

      const weekNoData = await getWeekNumber();
      const monthNo = await getMonthNumber(weekNoData);

      await PDReviewService.getPreviosQSI(monthNo, formValues.Project.value.Id);

      const response = await PDReviewService.getEmployeeAuditList();

      if (response.success) {
        const employeeItems = response?.employeeData?.items || [];

        const selectedIds = defaultValues?.attendees
          ? defaultValues.attendees
              .split(',')
              .map(id => parseInt(id?.trim(), 10))
          : [];

        const _employeeData = employeeItems.map(emp => {
          const isSelected = selectedIds.includes(emp.employeeId);
          return {
            id: emp.employeeId,
            title: `${emp?.userName?.trim()}`,
            isSelected,
          };
        });
        _employeeData.sort(
          (a, b) => Number(b.isSelected) - Number(a.isSelected),
        );

        setAttendeesComboData(_employeeData);

        const selectedTitles = _employeeData
          .filter(item => item.isSelected)
          .map(item => item);

        setFormValues(prev => ({
          ...prev,
          Attendees: {
            value: selectedTitles,
            isValid: true,
          },
        }));
      } else {
        handleError('Employee list Error', response.errorMessage);
      }
    } catch (error) {
      handleError('Initialization Error', error.message);
    } finally {
      setIsDataLoading(false);
    }
  };

  // Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails() {
      await getInitialComboSuggestions();
    }
    getAsyncDetails();
  }, []);
  return [
    isDataLoading,
    error,
    projectComboData,
    status,
    formValues,

    pdName,
    pdLeaveComboData,
    attendeesComboData,
    onItemSelected,
    onDatePicked,
    onTextChanged,
    onTimeSelect,

    onUploadPress,
    handleNames,
    onTapItem,
  ];
}
