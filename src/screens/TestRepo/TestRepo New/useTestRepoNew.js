import {useEffect, useState} from 'react';
import * as dateTimeUtils from '../../../utils/datetime.utils';
import {GetData} from '../../../store/LocalStorage';
import {handleError} from '../../../utils/flashMsg';

import * as TestRepoHelper from '../../../utils/localStorage/sqlite.utils';
import {StackActions} from '@react-navigation/native';
import {RouteName} from '../../../constants/RouteName';
import DocumentPicker from 'react-native-document-picker';
import {requestCameraPermission} from '../../../utils/permissions';
import * as SuggetionServices from '../../../services/Suggestion.service';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {Alert} from 'react-native';
import Enums from '../../../constants/Enums';

export default useTestRepoNew = (route, navigation) => {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  //  To Store All The Combo Suggestion Data
  const [projectComboData, setProjectComboData] = useState([]);

  const [materialComboData, setMaterialComboData] = useState([]);
  const [cameraModal, setCameraModal] = useState(false);
  const [unitModal, setUnitModal] = useState(false);
  const [contractorComboData, setContractorComboData] = useState([]);

  const routeParams = route.params;
  let defaultValues = null;
  if (routeParams) {
    defaultValues = routeParams.testRepoData;
  }

  const [formValues, setFormValues] = useState({
    Id: defaultValues?.Id || 0,
    ...defaultValues,
    Project: {
      value: {
        Id: defaultValues?.ProjectId || 0,
        Name: defaultValues?.ProjectName || '',
      },
      isValid: true,
    },
    Material: {
      value: {
        Id: defaultValues?.MaterialId || 0,
        Name: defaultValues?.MaterialName || '',
      },
      isValid: true,
    },
    SupplierName: {
      value: defaultValues?.SupplierName || '',
      isValid: true,
    },
    Brand: {
      value: defaultValues?.BrandName || '',
      isValid: true,
    },
    BrandApproved: {
      value: {
        Id: defaultValues?.BrandApprovedId || 0,
        Name: defaultValues?.BrandApprovedName || '',
      },
      isValid: true,
    },
    MaterialClass: {
      value: defaultValues?.MaterialClass || '',
      isValid: true,
    },
    Grade: {
      value: defaultValues?.Grade || '',
      isValid: true,
    },
    Quantity: {
      value: defaultValues?.Quantity || '',
      isValid: true,
    },
    Unit: {
      value: defaultValues?.Unit || '',

      isValid: true,
    },
    TestType: {
      value: {
        Id: defaultValues?.TestTypeId || 0,
        Name: defaultValues?.TestTypeName || '',
      },
      isValid: true,
    },
    TestName: {
      value: '',
      isValid: true,
    },
    TestValue: {
      value: '',
      isValid: true,
    },
    TestResult: {
      value: 'pass',
    },

    TestRemark: {
      value: defaultValues?.TestRemark || '',
      isValid: true,
    },
    Procurment: {
      value: {
        Id: defaultValues?.ProcurmentId || 0,
        Name: defaultValues?.ProcurmentName || '',
      },
      isValid: true,
    },

    Contractor: {
      value: {
        Id: defaultValues?.Contractor || 0,
        Name: defaultValues?.Contractor || '',
      },
      isValid: true,
    },
    WorkOrder: {
      value: defaultValues?.WorkOrder || '',
      isValid: true,
    },

    Time: dateTimeUtils.getCurrentDateTimeISO(),
    Date: dateTimeUtils.getCurrentDateTimeISO(),
    AddedBy: {
      value: {
        Id: '',
        Name: '',
      },
    },
    Attachment: '',
    ImagePath1: defaultValues?.ImagePath1 || '',
    ImagePath2: defaultValues?.ImagePath2 || '',
    ImagePath3: defaultValues?.ImagePath3 || '',

    TestChild: defaultValues?.TestResult || [],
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
    if (inputIdentifier === 'Project' || inputIdentifier === 'GPL') {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          Contractor: {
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

  const handleRadio = state => {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        TestResult: {value: state},
      };
    });
  };

  const onImageSelected = (index, imageData) => {
    let updatedFormValues = {...formValues};

    switch (index) {
      case 1:
        updatedFormValues.ImagePath1 = imageData;
        break;
      case 2:
        updatedFormValues.ImagePath2 = imageData;
        break;
      case 3:
        updatedFormValues.ImagePath3 = imageData;
        break;
    }

    setFormValues(updatedFormValues);
  };

  const handleAttachment = async () => {
    try {
      const doc = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf],
        allowMultiSelection: false,
      });
      if (doc[0].size > 5000 * 1024) {
        handleError('Error', 'Document size exceeds 5 MB limit.');
        return;
      }

      setFormValues(curInputs => ({
        ...curInputs,
        Attachment: doc[0].uri,
      }));
    } catch (err) {
      if (DocumentPicker.isCancel(err)) handleError('Attachment not added.');
      else handleError(err);
    }
  };

  const handleAddMore = () => {
    if (formValues.TestChild.length > 2) {
      handleError('Limit reaches', 'Already 3 items created.');
      return;
    }

    const testNameValidate = formValues.TestName.value.trim().length > 1;
    let reamarkValidate = true;
    if (formValues.TestResult.value == 'fail') {
      reamarkValidate = formValues.TestResult.value.trim().length > 1;
    }

    if (!testNameValidate || !reamarkValidate) {
      setFormValues(curInputs => ({
        ...curInputs,
        TestName: {
          value: curInputs.TestName.value,
          isValid: testNameValidate,
        },
        TestRemark: {
          value: curInputs.TestRemark.value,
          isValid: reamarkValidate,
        },
      }));
      return;
    }

    const newChild = {
      TestName: formValues.TestName.value,
      TestValue: formValues.TestValue.value,
      TestResult: formValues.TestResult.value,
      TestRemark: formValues.TestRemark.value,
    };

    setFormValues(curInputs => ({
      ...curInputs,
      TestChild: [...curInputs.TestChild, newChild],
      TestName: {
        value: '',
        isValid: true,
      },
      TestValue: {
        value: '',
        isValid: true,
      },
      TestResult: {
        value: 'pass',
      },
      TestRemark: {
        value: '',
      },
    }));
  };

  const handleRemove = index => {
    setFormValues(prevState => {
      const updatedTestChild = prevState.TestChild.filter(
        (_, i) => i !== index,
      );
      return {...prevState, TestChild: updatedTestChild};
    });
  };

  const onNextPress = async () => {
    try {
      const projectIsValid = formValues?.Project.value.Name.trim().length > 1;
      const supplierNameIsValid =
        formValues?.SupplierName?.value?.trim().length > 1;
      const materialClassIsValid =
        formValues?.MaterialClass?.value?.trim().length > 1;
      const gradeIsValid = formValues?.Grade?.value.trim().length > 1;
      const qualityIsValid = formValues?.Quantity?.value.trim().length > 1;
      const materialValid = formValues.Material.value.Name.trim().length > 2;
      const brandApprove =
        formValues.BrandApproved.value.Name.trim().length > 1;
      const testtypeValid = formValues.TestType.value.Name.trim().length > 1;
      const procurementvalid =
        formValues.Procurment.value.Name.trim().length > 1;
      const unitvalid = formValues.Unit.value.trim().length > 1;
      let contractorValid = true;
      if (formValues.Procurment.value.Name == 'Contractor') {
        contractorValid = formValues.Contractor.value.Name.trim().length > 1;
      }

      const attachmentValid =
        formValues.ImagePath1 || formValues.ImagePath2 || formValues.ImagePath3;

      if (!attachmentValid) {
        handleError('Error', 'Need one photo and fill all mandatory field.');
      }

      if (
        !projectIsValid ||
        !supplierNameIsValid ||
        !materialClassIsValid ||
        !gradeIsValid ||
        !qualityIsValid ||
        !materialValid ||
        !brandApprove ||
        !testtypeValid ||
        !procurementvalid ||
        !contractorValid ||
        !attachmentValid ||
        !unitvalid
      ) {
        setFormValues(curInputs => {
          return {
            ...curInputs,
            Project: {
              value: curInputs.Project.value,
              isValid: projectIsValid,
            },
            SupplierName: {
              value: curInputs.SupplierName.value,
              isValid: supplierNameIsValid,
            },
            MaterialClass: {
              value: curInputs.MaterialClass.value,
              isValid: materialClassIsValid,
            },
            Grade: {
              value: curInputs.Grade.value,
              isValid: gradeIsValid,
            },
            Quantity: {
              value: curInputs.Quantity.value,
              isValid: qualityIsValid,
            },

            Material: {
              value: curInputs.Material.value,
              isValid: materialValid,
            },
            BrandApproved: {
              value: curInputs.BrandApproved.value,
              isValid: brandApprove,
            },
            TestType: {
              value: curInputs.TestType.value,
              isValid: testtypeValid,
            },

            Procurment: {
              value: curInputs.Procurment.value,
              isValid: procurementvalid,
            },
            Unit: {
              value: curInputs.Unit.value,
              isValid: unitvalid,
            },

            Contractor: {
              value: curInputs.Contractor.value,
              isValid: contractorValid,
            },
          };
        });
        return;
      }

      const sqliteData = {
        Id: formValues.Id,
        MaterialName: formValues.Material.value.Name,
        MaterialId: formValues.Material.value.Id,
        BrandName: formValues.Brand.value,
        BrandApprovedName: formValues.BrandApproved.value.Name,
        BrandApprovedId: formValues.BrandApproved.value.Id,
        TestTypeName: formValues.TestType.value.Name,
        TestTypeId: formValues.TestType.value.Id,
        ProcurmentName: formValues.Procurment.value.Name,
        ProcurmentId: formValues.Procurment.value.Id,
        Contractor: formValues.Contractor.value.Name,
        WorkOrder: formValues.WorkOrder.value,
        Time: formValues.Time,
        Date: formValues.Date,
        ImagePath1: formValues.ImagePath1,
        ImagePath2: formValues.ImagePath2,
        ImagePath3: formValues.ImagePath3,
        TestChild: formValues.TestChild,
        Attachment: formValues.Attachment,
        ProjectID: formValues.Project.value.Id,
        ProjectName: formValues.Project.value.Name,
        SupplierName: formValues.SupplierName.value,
        MaterialClass: formValues.MaterialClass.value,
        Grade: formValues.Grade.value,
        Quantity: formValues.Quantity.value,
        Unit: formValues.Unit.value,
      };

      try {
        await TestRepoHelper.saveTestRepo(
          sqliteData,
          Enums.TESTREPO_ENTRY_TYPE.OFFLINE_ENTRY,
        )
          .then(async result => {
            let masterID = result.insertId;
            if (formValues.Id > 0) {
              masterID = formValues.Id;
            }
            for (let i = 0; i < formValues.TestChild.length; i++) {
              await TestRepoHelper.saveTestResult(
                formValues.TestChild[i],
                masterID,
              ).catch(e => console.log('child error test ', e));
            }
          })
          .catch(e => {
            console.log('test repo error', e);
          });
      } catch (e) {
        console.log('errror rrlksdfjasd', e);
      }

      const popAction = StackActions.pop(1);
      navigation.dispatch(popAction);
      navigation.navigate(RouteName.TestRepoList, {
        type: Enums.TESTREPO_LIST_TYPE.OFFLINE_ENTRY,
      });
    } catch (e) {
      console.log(e);
    }
  };

  const getInitialComboSuggestions = async () => {
    setIsDataLoading(true);
    const sessionData = await GetData('session');

    const _projectData = [];
    let tempData = await SuggetionServices.GetProjectSuggestion();

    tempData.forEach(element => {
      _projectData.push({
        id: element.id,
        title: element.title.trim(),
      });
    });
    setProjectComboData(_projectData);
    setFormValues(curInputs => {
      return {
        ...curInputs,
        AddedBy: {
          value: {Id: sessionData.UserId, Name: sessionData.UserName},
        },
      };
    });

    const temps = await SuggetionServices.GetTestRepoMaterial();

    setMaterialComboData(temps);
    setIsDataLoading(false);
  };

  const getDependingComboSuggestions = async () => {
    setContractorComboData(
      await SuggetionServices.GetContractorSuggestion_WIR(
        formValues.Project.value.Id,
      ),
    );
  };
  // Getting Combo Box Suggestion As Per Selection
  useEffect(() => {
    getDependingComboSuggestions();
  }, [formValues.Project]);

  useEffect(() => {
    const asyncItem = async () => {
      await getInitialComboSuggestions();
    };
    asyncItem();
  }, []);
  return [
    handleRadio,
    formValues,
    onItemSelected,
    onTextChanged,
    onNextPress,
    cameraModal,
    setCameraModal,
    onImageSelected,
    materialComboData,
    handleAttachment,

    handleAddMore,
    handleRemove,
    projectComboData,
    isDataLoading,
    unitModal,
    setUnitModal,
    contractorComboData,
  ];
};
