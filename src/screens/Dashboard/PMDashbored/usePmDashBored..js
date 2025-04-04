import {useEffect, useState} from 'react';
import * as SuggestionService from '../../../services/Suggestion.service';
import * as NcDownloadService from '../../../services/NcDownload.service';
import * as DashBoredService from '../../../services/DashBoard.services';
import {handleError} from '../../../utils/flashMsg';

export default usePmDashBoared = () => {
  const [pmVisitLoading, setPmVisitLoading] = useState(false);
  const [pmDefectLoading, setPmDefectLoading] = useState(false);

  const [projectComboData, setProjectComboData] = useState([]);
  const [regionComboData, setRegionComboData] = useState([]);
  const [pmVisitData, setPmVisitData] = useState([]);
  const [defectData, setDefectsData] = useState([]);

  const getCurrentDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getPreviousDate = () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 2);
    return yesterday.toISOString().split('T')[0];
  };

  const [formValues, setFormValues] = useState({
    Project: {
      value: {
        Id: 0,
        Name: '',
      },
      isValid: true,
    },
    Region: {
      value: {
        Id: 0,
        Name: '',
      },
      isValid: true,
    },
    StartDate: {
      value: getPreviousDate(),
      isValid: true,
    },
    EndDate: {
      value: getCurrentDate(),
      isValid: true,
    },
  });

  const onDatePicked = (inputIdentifier, enteredValue) => {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: enteredValue,
          isValid: false,
        },
      };
    });
  };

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
    if (inputIdentifier === 'Region') {
      console.log('Project So Phase Reset.');
      setFormValues(curInputs => {
        return {
          ...curInputs,
          Project: {
            value: {
              Id: 0,
              Name: '',
            },
            isValid: false,
          },
        };
      });
    }
  }

  const handlePMVisit = async () => {
    setPmVisitLoading(true);
    let payload = {
      fromDate: formValues.StartDate.value,
      toDate: formValues.EndDate.value,
      RegionId: formValues.Region.value.Id,
      ProjectId: formValues.Project.value.Id,
    };

    let data = await DashBoredService.downloadPMqhourVisitStatus(payload);
    if (data.success) {
      setPmVisitData(data.data);
    } else {
      handleError(
        'Error',
        `Error while Download top 10 NC ${data.errorMessage}`,
      );
    }
    setPmVisitLoading(false);
  };

  const handlePMDefects = async () => {
    setPmDefectLoading(true);
    let payload = {
      fromDate: formValues.StartDate.value,
      toDate: formValues.EndDate.value,
      RegionId: formValues.Region.value.Id,
      ProjectId: formValues.Project.value.Id,
    };

    let data = await DashBoredService.downloadPMqhourProjectViseDefects(
      payload,
    );
    if (data.success) {
      setDefectsData(data.data);
    } else {
      handleError(
        'Error',
        `Error while Download top 10 NC ${data.errorMessage}`,
      );
    }
    setPmDefectLoading(false);
  };

  const getDependingComboSuggestions = async () => {
    let tempData = await NcDownloadService.downloadProjectData(
      formValues?.Region?.value?.Id,
    );

    setProjectComboData(tempData.data);
  };

  const getInitialComboSuggestions = async () => {
    let ncData = await NcDownloadService.downloadRegionData();
    if (ncData.success) {
      setRegionComboData(ncData.data);
    } else {
      handleError('Error', `Error at download region ${ncData.errorMessage}`);
    }
  };

  useEffect(() => {
    getDependingComboSuggestions();
  }, [formValues.Region]);

  useEffect(() => {
    async function getAsyncDetails() {
      await getInitialComboSuggestions();
    }
    getAsyncDetails();
  }, []);
  return [
    pmDefectLoading,
    pmVisitLoading,
    projectComboData,
    formValues,
    regionComboData,
    onItemSelected,
    onDatePicked,
    handlePMVisit,

    pmVisitData,
    handlePMDefects,
    defectData,
  ];
};
