import AxiosRequest from '../utils/axios.utils';
import * as LocalStorage from '../store/LocalStorage';
import {Alert} from 'react-native';
import * as ArrayHelper from './../utils/array.utils';

export const SUGGESTION_ACTIVITY = 'Suggestion_Activity';
export const SUGGESTION_ACTIVITY_WIR = 'Suggestion_Activity_WIR';
export const SUGGESTION_ACTIVITY_STRUCTURALREPO =
  'Suggestion_Activity_STRUCTURALREPO';
export const SUGGESTION_ACTIVITY_AUDIT = 'Suggestion_Activity_Audit';
export const SUGGESTION_ACTIVITY_PMCHECK = 'Suggestion_Activity_PMCheck';
export const SUGGESTION_ACTIVITY_CCCHECK = 'Suggestion_Activity_CCCheck';
export const SUGGESTION_ACTIVITY_PDCHECK = 'Suggestion_Activity_PDCheck';
export const SUGGESTION_ACTIVITY_RHCHECK = 'Suggestion_Activity_RHCheck';
export const SUGGESTION_ACTIVITY_ZCEOCHECK = 'Suggestion_Activity_ZCEOCheck';
export const SUGGESTION_ACTIVITY_ArchitectQHour =
  'Suggestion_Activity_ArchitectQHour';
export const SUGGESTION_ACTIVITY_SNAGGING = 'Suggestion_Activity_Snagging';
export const SUGGESTION_CHECKLIST = 'Suggestion_CheckList';
export const SUGGESTION_WIR_CHECKLIST = 'Suggestion_Wir_CheckList';
export const WIR_VALIDATION_DATA = 'WIR_VALIDATION_DATA';
export const SUGGESTION_PROJECT = 'Suggestion_Project';
export const SUGGESTION_NC = 'Suggestion_NC';
export const SUGGESTION_NATUREOCCURRENCE = 'Suggestion_NatureOccurrence';
export const SUGGESTION_SEVERITY = 'Suggestion_Severity';
export const SUGGESTION_LOCATION = 'Suggestion_Location';
export const SUGGESTION_EMPLOYEE = 'Suggestion_Employee';
export const TESTREPO_MATERIAL = 'TestRepo_Material';

/* =================================== */
export const GetCheckListGroupSuggestion = async (
  activityId = 0,
  moduleName,
  iswir = false,
) => {
  let suggestionData = iswir
    ? await LocalStorage.GetData(SUGGESTION_WIR_CHECKLIST)
    : await LocalStorage.GetData(SUGGESTION_CHECKLIST);

  if (suggestionData === null || suggestionData?.length <= 0) {
    return [];
  }

  suggestionData = suggestionData
    .filter(data => {
      return (
        data.checklistGroupId === activityId && data.moduleName === moduleName
      );
    })
    .map(data => {
      return {id: data.catergoryId, title: data.categoryName.trim()};
    });
  suggestionData = ArrayHelper.remove_duplicate_suggestions(suggestionData);

  return suggestionData;
};

export const GetAuditCheckListSuggestion = async (
  groupId = 0,
  counter,
  moduleName,
  auditType,
) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_CHECKLIST);
  if (suggestionData === null || suggestionData?.length <= 0) {
    return [];
  }
  suggestionData = suggestionData
    .filter(data => {
      return data.catergoryId === groupId && data.moduleName === moduleName;
    })
    .map(data => {
      return {
        SerialNo: counter++,
        ItemId: +data.checkListId,
        ItemName: data.question.trim(),
        ActivityId: data.checklistGroupId,
        GroupId: data.catergoryId,
        GroupName: data.categoryName.trim(),
        Answer: auditType == 2 ? 'NA' : '',
        Remarks: '',
        PMCDescription: '',
        ImagePath1: '',
        ImagePath2: '',
        ImagePath3: '',
      };
    })
    .sort((a, b) => {
      return a.ItemId - b.ItemId;
    });
  return suggestionData;
};

export const GetCheckListSuggestion = async (
  groupId = 0,
  counter,
  moduleName,
  isWir = false,
) => {
  let suggestionData = isWir
    ? await LocalStorage.GetData(SUGGESTION_WIR_CHECKLIST)
    : await LocalStorage.GetData(SUGGESTION_CHECKLIST);
  if (suggestionData === null || suggestionData?.length <= 0) {
    return [];
  }
  suggestionData = suggestionData
    .filter(data => {
      return data.catergoryId === groupId && data.moduleName === moduleName;
    })
    .map(data => {
      return {
        SerialNo: counter++,
        ItemId: +data.checkListId,
        ItemName: data.question.trim(),
        ActivityId: data.checklistGroupId,
        GroupId: data.catergoryId,
        GroupName: data.categoryName.trim(),
        Answer: 'PASS',
        Remarks: '',
        PMCDescription: '',
        ImagePath1: '',
        ImagePath2: '',
        ImagePath3: '',
      };
    })
    .sort((a, b) => {
      return a.ItemId - b.ItemId;
    });
  return suggestionData;
};

export const LoadCheckListSuggestion = async data => {
  await LocalStorage.RemoveData(SUGGESTION_CHECKLIST);
  await LocalStorage.StoreData(SUGGESTION_CHECKLIST, data);
  return {
    success: true,
    errorMessage: '',
  };
};

export const GetCheckListData = () => {
  return AxiosRequest({
    url: '/Checklist/GetChecklistAll',
    method: 'GET',
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
      };

      if (response.status !== 200) {
        Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        Alert.alert('Error', response.data.message);
        returnData.success = false;
        returnData.errorMessage = response.data.message;
        return returnData;
      }
      returnData.data = response.data.data;
      return returnData;
    })
    .catch(error => {
      Alert.alert('Error DL', error.message);
      console.log('Error : ', JSON.stringify(error));
      return {
        success: false,
        errorMessage: error.message,
      };
    });
};

//in this you only get wir data

export const LoadWirCheckListSuggestion = async data => {
  await LocalStorage.RemoveData(SUGGESTION_WIR_CHECKLIST);
  await LocalStorage.StoreData(SUGGESTION_WIR_CHECKLIST, data);
  return {
    success: true,
    errorMessage: '',
  };
};

export const GetWirCheckListData = () => {
  return AxiosRequest({
    url: '/Checklist/GetWirChecklistAll',
    method: 'GET',
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
      };

      if (response.status !== 200) {
        Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        Alert.alert('Error', response.data.message);
        returnData.success = false;
        returnData.errorMessage = response.data.message;
        return returnData;
      }

      LoadWirCheckListSuggestion(response.data.data);
    })
    .catch(error => {
      Alert.alert('Error DL', error.message);
      console.log('Error : ', JSON.stringify(error));
      return {
        success: false,
        errorMessage: error.message,
      };
    });
};

/* ==================================== */

export const GetWIRValidationData = async flatId => {
  let wirData = await LocalStorage.GetData(WIR_VALIDATION_DATA);

  if (wirData === null || wirData?.length <= 0) {
    return [];
  }
  wirData = wirData
    .filter(data => {
      return data.flatId === flatId;
    })
    .map(data => {
      return {
        flatId: +data.flatId,
        activityId: +data.activityId,
        wirId: +data.wirId,
      };
    })
    .sort((a, b) => {
      return b.wirId - a.wirId;
    });
  return wirData[0];
};

export const LoadWIRValidationData = async data => {
  await LocalStorage.RemoveData(WIR_VALIDATION_DATA);
  await LocalStorage.StoreData(WIR_VALIDATION_DATA, data);
  return {
    success: true,
    errorMessage: '',
  };
};

export const FetchWIRValidationData = userId => {
  return AxiosRequest({
    url: '/WIR/WIRProrityWiseData',
    method: 'GET',
    params: {userId: userId},
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
      };

      if (response.status !== 200) {
        Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        Alert.alert('Error', response.data.message);
        returnData.success = false;
        returnData.errorMessage = response.data.message;
        return returnData;
      }
      returnData.data = response.data.data;
      return returnData;
    })
    .catch(error => {
      Alert.alert('Error DL', error.message);
      console.log('Error : ', JSON.stringify(error));
      return {
        success: false,
        errorMessage: error.message,
      };
    });
};

/* ==================================== */

/* =================================== */
export const GetLocationSuggestion = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_LOCATION);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {id: data.LocationId, title: data.LocationName.trim()};
  });
  return suggestionData;
};

export const LoadLocationSuggestion = data => {
  LocalStorage.StoreData(SUGGESTION_LOCATION, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetSeveritySuggestion = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_SEVERITY);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {id: data.SeverityNCId, title: data.SeverityNCName.trim()};
  });
  return suggestionData;
};

export const LoadSeveritySuggestion = data => {
  LocalStorage.StoreData(SUGGESTION_SEVERITY, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetNatureOccurrenceSuggestion = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_NATUREOCCURRENCE);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {id: data.OccuranceNCId, title: data.OccuranceName.trim()};
  });
  return suggestionData;
};

export const LoadNatureOccurrenceSuggestion = data => {
  LocalStorage.StoreData(SUGGESTION_NATUREOCCURRENCE, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetNCSuggestion = async (acivityId = 0) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_NC);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData
    .filter(data => {
      return data.ActivityNCId === acivityId;
    })
    .map(data => {
      return {id: data.NCId, title: data.NcName.trim()};
    });
  return suggestionData;
};

export const LoadNCSuggestion = data => {
  LocalStorage.StoreData(SUGGESTION_NC, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetActivitySuggestionForWIR = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_ACTIVITY_WIR);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

export const LoadActivitySuggestionForWIR = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_WIR, data);
  return {
    success: true,
    errorMessage: '',
  };
};

export const LoadActivitySuggestionForStructuralRepo = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_STRUCTURALREPO, data);
  return {
    success: true,
    errorMessage: '',
  };
};
export const GetActivitySuggestionForStructuralRepo = async () => {
  let suggestionData = await LocalStorage.GetData(
    SUGGESTION_ACTIVITY_STRUCTURALREPO,
  );
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

/* =================================== */
export const GetActivitySuggestionForAudit = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_ACTIVITY_AUDIT);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

export const LoadActivitySuggestionForAudit = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_AUDIT, data);

  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetActivitySuggestionForCCCheck = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_ACTIVITY_CCCHECK);

  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

export const LoadActivitySuggestionForCCCheck = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_CCCHECK, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetActivitySuggestionForPDCheck = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_ACTIVITY_PDCHECK);

  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

export const LoadActivitySuggestionForPDCheck = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_PDCHECK, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== RH suggestion */
export const GetActivitySuggestionForRHCheck = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_ACTIVITY_RHCHECK);

  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

export const LoadActivitySuggestionForRHCheck = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_RHCHECK, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== ZCEO suggestion */

export const GetActivitySuggestionForZCEOCheck = async () => {
  let suggestionData = await LocalStorage.GetData(
    SUGGESTION_ACTIVITY_ZCEOCHECK,
  );

  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

export const LoadActivitySuggestionForZCEOCheck = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_ZCEOCHECK, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetActivitySuggestionForPMCheck = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_ACTIVITY_PMCHECK);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

export const LoadActivitySuggestionForPMCheck = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_PMCHECK, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetActivitySuggestionForArchitectQHour = async () => {
  let suggestionData = await LocalStorage.GetData(
    SUGGESTION_ACTIVITY_ArchitectQHour,
  );
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

export const LoadActivitySuggestionForArchitectQHour = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_ArchitectQHour, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetActivitySuggestionForSnagging = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_ACTIVITY_SNAGGING);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: data.ChecklistGroupId,
      title: data.ChecklistGroupDescription.trim(),
    };
  });
  return suggestionData;
};

export const LoadActivitySuggestionForSnagging = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY_SNAGGING, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetActivitySuggestion = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_ACTIVITY);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {id: data.ActivityNCId, title: data.ActivityNCName.trim()};
  });
  return suggestionData;
};

export const LoadActivitySuggestion = data => {
  LocalStorage.StoreData(SUGGESTION_ACTIVITY, data);
  return {
    success: true,
    errorMessage: '',
  };
};

/* =================================== */
export const GetProjectSuggestion = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);

  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {
      id: +data.proectId,
      title: data.proectName.trim(),
      checklistValidation: data.checklistValidation,
      skipChecklistValidation: data.isCheklistProject,
    };
  });
  return suggestionData;
};

export const LoadProjectSuggestion = async userId => {
  return AxiosRequest({
    url: '/Project/GetProjectData',
    method: 'GET',
    params: {empId: userId},
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
      };

      if (response.status !== 200) {
        Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        Alert.alert('Error', response.data.message);
        returnData.success = false;
        returnData.errorMessage = response.data.message;
        return returnData;
      }

      //await new Promise((resolve) => setTimeout(resolve, 1000));

      //  Setting Suggestion In Store

      LocalStorage.StoreData(SUGGESTION_PROJECT, response.data.data);

      return returnData;
    })
    .catch(error => {
      Alert.alert('Error', error.message);
      return {
        success: false,
        errorMessage: error.message,
      };
    });
};

/* =================================== */
export const GetEmployeeSuggestion = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_EMPLOYEE);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }
  suggestionData = suggestionData.map(data => {
    return {id: data.Id, title: data.Name.trim()};
  });
  return suggestionData;
};

export const LoadEmployeeSuggestion = userId => {
  return AxiosRequest({
    url: '/Employee/GetSiteInchargeEmployee',
    method: 'GET',
    params: {userId: userId},
    // method: 'POST',
    // headers: { 'Content-Type': 'application/json' },
    // data: {
    //     pageNumber: 0,
    //     pageSize: 15123,
    //     userId: userId,
    //     type: 3,
    // },
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
      };

      if (response.status !== 200) {
        Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        Alert.alert('Error', response.data.message);
        returnData.success = false;
        returnData.errorMessage = response.data.message;
        return returnData;
      }

      //await new Promise((resolve) => setTimeout(resolve, 1000));
      //console.log('====================================');
      //console.log(response.data.data);
      //console.log('====================================');
      let employeeList = [];
      if (response.data?.data?.length > 0) {
        response.data?.data?.forEach(element => {
          if (+element.typeOfEmp === 3) {
            employeeList.push({
              Id: element.employeeId,
              Name: element.emailId,
            });
          }
        });
      }

      //  Setting Suggestion In Store
      LocalStorage.StoreData(SUGGESTION_EMPLOYEE, employeeList);

      return returnData;
    })
    .catch(error => {
      Alert.alert('Error', error.message);
      return {
        success: false,
        errorMessage: error.message,
      };
    });
};

/* =================================== */
export const GetPhaseSuggestion = async (projectId = 0) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);
  if (suggestionData.length <= 0) {
    return suggestionData;
  }

  //  Filtering Projects
  suggestionData = suggestionData.filter(allData => {
    return allData.proectId === projectId;
  });
  if (suggestionData.length === 0) {
    return suggestionData;
  }

  suggestionData = suggestionData[0].lstPhase.map(phaseData => {
    return {
      id: phaseData.phaseId,
      title: phaseData.phaseName.trim(),
      discipline: phaseData?.discipline,
    };
  });

  return suggestionData;
};

/* =================================== */
export const GetContractorSuggestion = async (projectId = 0) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return [];
  }

  //  Filtering Projects
  suggestionData = suggestionData.filter(allData => {
    return allData.proectId === projectId;
  });
  if (suggestionData?.length === 0) {
    return [];
  }

  suggestionData = suggestionData[0].lstContractor.map(contractorData => {
    return {
      id: contractorData.employeeId,
      title: contractorData.empName.trim(),
    };
  });

  return suggestionData;
};

export const GetContractorSuggestion_WIR = async (projectId = 0) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);

  if (suggestionData?.length <= 0 || suggestionData == null) {
    return suggestionData;
  }

  //  Filtering Projects
  suggestionData = suggestionData.filter(allData => {
    return allData.proectId === projectId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  suggestionData = suggestionData[0].lstContractor
    .filter(allData => {
      return allData.entityId !== 0;
    })
    .map(contractorData => {
      return {id: contractorData.entityId, title: contractorData.entityName};
    });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //return suggestionData;
  return ArrayHelper.removeDuplicateObjects(suggestionData);
};

export const GetConsultantSuggestion_StrRepo = async (projectId = 0) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);

  if (suggestionData?.length <= 0 || suggestionData == null) {
    return suggestionData;
  }

  //  Filtering Projects
  suggestionData = suggestionData.filter(allData => {
    return allData.proectId === projectId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  suggestionData = suggestionData[0].consultantList
    .filter(allData => {
      return allData.consultantId !== 0;
    })
    .map(contractorData => {
      return {
        id: contractorData.consultantId,
        title: contractorData.consultantName,
      };
    });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //return suggestionData;
  return ArrayHelper.removeDuplicateObjects(suggestionData);
};

//  contractor based on activity and tower
export const GetContractorSuggestionBasedActivityAndTower = async (
  projectId = 0,
  phaseId = 0,
  towerId = 0,
  activityId = 0,
  activityType,
) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return suggestionData;
  }

  //  Filtering Projects
  suggestionData = suggestionData.filter(allData => {
    return allData.proectId === projectId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Phase
  suggestionData = suggestionData[0].lstPhase.filter(phaseData => {
    return phaseData.phaseId === phaseId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Towers
  suggestionData = suggestionData[0].lstTower.filter(towerData => {
    return towerData.towerId === towerId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering activity
  suggestionData = suggestionData[0].lstContractors.filter(towerData => {
    const temp = towerData[activityType];

    const pmchohArray = temp?.split(', ')?.map(item => item?.trim());

    return pmchohArray?.includes(activityId?.toString());
  });

  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  return ArrayHelper.removeDuplicateEntityName(suggestionData);
};

/* =================================== TOWER*/
export const GetTowerSuggestion = async (projectId = 0, phaseId = 0) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return suggestionData;
  }

  //  Filtering Projects
  suggestionData = suggestionData.filter(allData => {
    return allData.proectId === projectId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Phase
  suggestionData = suggestionData[0].lstPhase.filter(phaseData => {
    return phaseData.phaseId === phaseId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  let towerData = suggestionData[0].lstTower?.map(towerData => {
    return {id: towerData.towerId, title: towerData.towerName.trim()};
  });

  if (towerData.length === 0) {
    return towerData;
  }

  return towerData;
};

// ===========get cordinates all projects========
export const GetGeoLocationList = async () => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);

  if (!suggestionData || suggestionData.length === 0) {
    return suggestionData;
  }

  let result = [];

  suggestionData.forEach(project => {
    project.lstPhase.forEach(phase => {
      phase.lstTower.forEach(tower => {
        result.push({
          projectName: project.proectName,
          phaseName: phase.phaseName,
          towerName: tower.towerName.trim(),
          latitude: tower.latitude,
          longitude: tower.longitude,
          radius: tower.radius,
        });
      });
    });
  });

  return result;
};

//=============== geo fence
export const GetGeoRegionSuggestion = async (
  projectId = 0,
  phaseId = 0,
  towerId = 0,
) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);

  if (suggestionData?.length <= 0 || suggestionData == null) {
    return suggestionData;
  }

  //  Filtering Projects
  suggestionData = suggestionData.filter(allData => {
    return allData.proectId === projectId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Phase
  suggestionData = suggestionData[0].lstPhase.filter(phaseData => {
    return phaseData.phaseId === phaseId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Towers
  suggestionData = suggestionData[0].lstTower.filter(towerData => {
    return towerData.towerId === towerId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  const region = {
    geoFenceRegionLatitude: suggestionData[0].latitude,
    geoFenceRegionLongitude: suggestionData[0].longitude,
    geoFenceRegionRadius: suggestionData[0].radius,
  };

  return region;
};

/* ===================================  floor*/
export const GetFloorSuggestion = async (
  projectId = 0,
  phaseId = 0,
  towerId = 0,
) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return suggestionData;
  }

  //  Filtering Projects
  suggestionData = suggestionData.filter(allData => {
    return allData.proectId === projectId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Phase
  suggestionData = suggestionData[0].lstPhase.filter(phaseData => {
    return phaseData.phaseId === phaseId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Towers
  suggestionData = suggestionData[0].lstTower.filter(towerData => {
    return towerData.towerId === towerId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  suggestionData = suggestionData[0].lstFloor.map(floorData => {
    return {id: floorData.floorId, title: floorData.floorName.trim()};
  });

  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  return suggestionData;
};

/* =================================== */
export const GetFlatSuggestion = async (
  projectId = 0,
  phaseId = 0,
  towerId = 0,
  floorId = 1,
) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);

  if (suggestionData?.length <= 0 || suggestionData == null) {
    return suggestionData;
  }

  //  Filtering Projects
  suggestionData = suggestionData.filter(allData => {
    return allData.proectId === projectId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Phase
  suggestionData = suggestionData[0].lstPhase.filter(phaseData => {
    return phaseData.phaseId === phaseId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Towers
  suggestionData = suggestionData[0].lstTower.filter(towerData => {
    return towerData.towerId === towerId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  //  Filtering Floor
  suggestionData = suggestionData[0].lstFloor.filter(floorData => {
    return floorData.floorId === floorId;
  });
  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  suggestionData = suggestionData[0].lstFlat.map(flatData => {
    return {id: flatData.flatId, title: flatData.flatName.trim()};
  });

  if (suggestionData?.length === 0) {
    return suggestionData;
  }

  return suggestionData;
};

/* =================================== */
export const GetCommonSuggestionData = () => {
  return AxiosRequest({
    url: '/Common/AllMobileDDL',
    method: 'GET',
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
      };

      if (response.status !== 200) {
        Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        Alert.alert('Error', response.data.message);
        returnData.success = false;
        returnData.errorMessage = response.data.message;
        return returnData;
      }
      returnData.data = response.data.data;
      return returnData;
    })
    .catch(error => {
      Alert.alert('Error DL', error.message);
      console.log('Error : ', JSON.stringify(error));
      return {
        success: false,
        errorMessage: error.message,
      };
    });
};

/* =================================== */
/* ===================================  all tower*/
export const archAllTowersByProjectId = async (projectId = 0) => {
  try {
    let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);
    if (suggestionData?.length <= 0 || suggestionData == null) {
      return suggestionData;
    }

    // Filtering Projects
    let filteredProjects = suggestionData.filter(project => {
      return project.proectId === projectId;
    });

    if (filteredProjects?.length === 0) {
      return filteredProjects;
    }

    // Extracting towers from the filtered projects
    let allTowers = [];
    filteredProjects.forEach(project => {
      project.lstPhase.forEach(phase => {
        if (phase.lstTower) {
          phase.lstTower.forEach(tower => {
            allTowers.push({
              id: tower.towerId,
              title: tower.towerName,
            });
          });
        }
      });
    });

    if (allTowers.length === 0) {
      return allTowers;
    }

    return allTowers;
  } catch (error) {
    console.error('Error fetching suggestion data:', error);
    return [];
  }
};

export const archGetFloorSuggestion = async (projectId = 0, towerId = 0) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return suggestionData;
  }

  // Filtering Projects
  let filteredProjects = suggestionData.filter(project => {
    return project.proectId === projectId;
  });

  if (filteredProjects?.length === 0) {
    return filteredProjects;
  }

  // Extracting floors based on the provided towerId
  let floors = [];
  filteredProjects.forEach(project => {
    project.lstPhase.forEach(phase => {
      if (phase.lstTower) {
        phase.lstTower.forEach(tower => {
          if (tower.towerId === towerId) {
            floors = tower.lstFloor.map(floorData => {
              return {
                id: floorData.floorId,
                title: floorData.floorName.trim(),
              };
            });
          }
        });
      }
    });
  });

  if (floors.length === 0) {
    return floors;
  }

  return floors;
};

export const archGetFlatSuggestion = async (
  projectId = 0,
  towerId = 0,
  floorId = 0,
) => {
  let suggestionData = await LocalStorage.GetData(SUGGESTION_PROJECT);
  if (suggestionData?.length <= 0 || suggestionData == null) {
    return suggestionData;
  }

  // Filtering Projects
  let filteredProjects = suggestionData.filter(project => {
    return project.proectId === projectId;
  });

  if (filteredProjects?.length === 0) {
    return filteredProjects;
  }

  // Extracting flats based on the provided towerId and floorId
  let flats = [];
  filteredProjects.forEach(project => {
    project.lstPhase.forEach(phase => {
      if (phase.lstTower) {
        phase.lstTower.forEach(tower => {
          if (tower.towerId === towerId) {
            tower.lstFloor.forEach(floor => {
              if (floor.floorId === floorId) {
                flats = floor.lstFlat.map(flatData => {
                  return {
                    id: flatData.flatId,
                    title: flatData.flatName.trim(),
                  };
                });
              }
            });
          }
        });
      }
    });
  });

  if (flats.length === 0) {
    return flats;
  }

  return flats;
};
export const GetTestRepoMaterial = async () => {
  let suggestionData = await LocalStorage.GetData(TESTREPO_MATERIAL);

  return suggestionData;
};

export const LoadTestRepoMaterial = async data => {
  LocalStorage.StoreData(TESTREPO_MATERIAL, data);
  return {
    success: true,
    errorMessage: '',
  };
};
