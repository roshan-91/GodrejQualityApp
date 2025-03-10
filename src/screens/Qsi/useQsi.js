import {useEffect, useState} from 'react';
import * as SuggestionService from '../../services/Suggestion.service';
import * as QsiServices from '../../services/qsi.service';
import {handleError} from '../../utils/flashMsg';

export const useQsi = () => {
  const [projectComboData, setProjectComboData] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [year, setYear] = useState(null);
  const [month, setMonth] = useState(null);
  const [project, setProject] = useState(null);
  const [data, setData] = useState([]);

  const yearsData = [
    {label: '2025', value: '2025'},
    {label: '2024', value: '2024'},
    {label: '2023', value: '2023'},
    {label: '2022', value: '2022'},
    {label: '2021', value: '2021'},
    {label: '2020', value: '2020'},
    {label: '2019', value: '2019'},
    {label: '2018', value: '2018'},
    {label: '2017', value: '2017'},
    {label: '2016', value: '2016'},
    {label: '2027', value: '2027'},
    {label: '2026', value: '2026'},
  ];

  const monthData = [
    {label: 'Jan', value: '1'},
    {label: 'Feb', value: '2'},
    {label: 'Mar', value: '3'},
    {label: 'Apr', value: '4'},
    {label: 'May', value: '5'},
    {label: 'Jun', value: '6'},
    {label: 'Jul', value: '7'},
    {label: 'Aug', value: '8'},
    {label: 'Sep', value: '9'},
    {label: 'Oct', value: '10'},
    {label: 'Nov', value: '11'},
    {label: 'Dec', value: '12'},
  ];

  const handleSubmit = async () => {
    if (!month || !year || !project) {
      handleError(
        'Missing Information',
        'Please select a year, month, and project to proceed.',
      );
      return;
    }
    setIsDataLoading(true);
    try {
      const res = await QsiServices.downloadQSI(month, year, project);

      setData(res.data);
      setIsDataLoading(false);
    } catch (e) {
      handleError('Error', e.toString());
      setIsDataLoading(false);
    }
  };

  const getInitialComboSuggestions = async () => {
    setIsDataLoading(true);
    const _projectData = [];
    let tempData = await SuggestionService.GetProjectSuggestion();
    tempData.forEach(element => {
      _projectData.push({
        label: element.title.trim(),
        value: element.id,
      });
    });

    setProjectComboData(_projectData);
    setIsDataLoading(false);
  };

  useEffect(() => {
    async function getAsyncDetails() {
      await getInitialComboSuggestions();
    }
    getAsyncDetails();
  }, []);

  return [
    isDataLoading,
    yearsData,
    monthData,
    projectComboData,
    year,
    setYear,
    month,
    setMonth,
    project,
    setProject,
    handleSubmit,
    data,
  ];
};
