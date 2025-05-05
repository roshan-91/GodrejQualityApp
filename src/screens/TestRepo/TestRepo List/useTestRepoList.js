import {Alert} from 'react-native';
import {useState, useEffect} from 'react';
import * as SqliteHelper from '../../../utils/localStorage/sqlite.utils';
import * as TestRepoDownloader from '../../../services/TestRepoDownload.services';
import * as SuggestionService from '../../../services/Suggestion.service';
import * as DateTimeHelper from './../../../utils/datetime.utils';
import Enums from '../../../constants/Enums';
import {RouteName} from '../../../constants/RouteName';
import {downloadTestRepoHistory} from '../../../services/TestRepoDownload.services';
import DocumentPicker from 'react-native-document-picker';

export default function useTestRepoNew(route, navigation) {
  const [testRepoList, setTestRepoList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [isHistoryModelOpen, setIsHistoryModelOpen] = useState(false);
  const [historicalData, setHistoricalData] = useState('');

  const {type} = route?.params;

  const handleApprove = async id => {
    await SqliteHelper.updateTestRepoField(
      id,
      'Status',
      Enums.LIST_STATUS.APPROVED,
    );
    const selectedItem = testRepoList.find(item => item.Id === id);
    const remark = selectedItem ? selectedItem.Comment : '';
    await SqliteHelper.updateTestRepoField(id, 'Comment', remark);
    getTestRepoFromDataBase();
  };
  const handleCompliance = async id => {
    await SqliteHelper.updateTestRepoField(
      id,
      'Status',
      Enums.LIST_STATUS.COMPLIANCE,
    );
    const selectedItem = testRepoList.find(item => item.Id === id);
    const remark = selectedItem ? selectedItem.Comment : '';
    await SqliteHelper.updateTestRepoField(id, 'Comment', remark);
    getTestRepoFromDataBase();
  };

  const handleReamrk = (e, id) => {
    setTestRepoList(prevList =>
      prevList.map(item => (item.Id === id ? {...item, Comment: e} : item)),
    );
  };

  const handleReject = async id => {
    Alert.alert('Confirm Rejection', 'Are you sure you want to reject this?', [
      {
        text: 'No',
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: async () => {
          await SqliteHelper.updateTestRepoField(
            id,
            'Status',
            Enums.LIST_STATUS.REJECT,
          );

          const selectedItem = testRepoList.find(item => item.Id === id);
          const remark = selectedItem ? selectedItem.Comment : '';
          await SqliteHelper.updateTestRepoField(id, 'Comment', remark);
          getTestRepoFromDataBase();
        },
      },
    ]);
  };

  const hanldleAttachment = async id => {
    try {
      const doc = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf],
        allowMultiSelection: false,
      });
      if (doc[0].size > 5000 * 1024) {
        handleError('Error', 'Document size exceeds 5 MB limit.');
        return;
      }

      console.log('============== ', doc[0].uri);

      await SqliteHelper.updateTestRepoField(id, 'Attachment', doc[0].uri);
      setTestRepoList(prevList =>
        prevList.map(item =>
          item.Id === id ? {...item, Attachemnt: doc[0].uri} : item,
        ),
      );
      getTestRepoFromDataBase();
    } catch (err) {
      if (DocumentPicker.isCancel(err)) handleError('Attachment not added.');
      else handleError(err);
    }
  };

  const onImageSelected = async (index, imageData, id) => {
    let fieldKey = `ImagePath${index}`;

    await SqliteHelper.updateTestRepoField(id, fieldKey, imageData);

    setTestRepoList(prevList =>
      prevList.map(item =>
        item.Id === id ? {...item, [fieldKey]: imageData} : item,
      ),
    );
  };

  const onHistoryPress = async id => {
    if (id > 0) {
      const testRepoHistoryData = await downloadTestRepoHistory(id);
      console.log(
        'testRepoHistoryData======================',
        testRepoHistoryData,
      );

      if (testRepoHistoryData.success === false) {
        Alert.alert(
          'Test Repo Historic Data',
          'Failed TO Download Test Repo Historic Details : ' +
            testRepoHistoryData.errorMessage,
        );
        return;
      }

      setHistoricalData(testRepoHistoryData.testRepoData);
    }
    setIsHistoryModelOpen(true);
  };

  const handleDelete = async Id => {
    const confirmed = await new Promise(resolve => {
      Alert.alert(
        'Delete GeoFens Data',
        'Are you sure you want to delete?',
        [
          {
            text: 'Cancel',
            onPress: () => resolve(false),
            style: 'cancel',
          },
          {
            text: 'OK',
            onPress: () => resolve(true),
          },
        ],
        {cancelable: false},
      );
    });

    if (confirmed) {
      try {
        await SqliteHelper.deleteTestRepo(Id);
        await getTestRepoFromDataBase();
      } catch (error) {
        console.error('Error deleting GeoFence data:', error);
      }
    } else {
      console.log('Deletion cancelled by user.');
    }
  };

  const handleEdit = item => {
    navigation.navigate(RouteName.TestRepoNew, {testRepoData: item});
  };

  const handleRefresh = async () => {
    getTestRepoFromDataBase();
  };

  const getTestRepoFromDataBase = async () => {
    // setIsDataLoading(true);

    if (type === Enums.TESTREPO_LIST_TYPE.ONLINE_HISTORY) {
      let dataList = [];
      let testRepoResult = await TestRepoDownloader.downloadOnlineHistory();

      if (testRepoResult.success === false) {
        setIsDataLoading(false);
        Alert.alert(
          'Test Repo List Download Failed',
          'Failed TO Download List Details : ' + testRepoResult.errorMessage,
        );
        return;
      }

      setIsDataLoading(false);

      for (let index = 0; index < testRepoResult.testRepoData.length; index++) {
        let data = testRepoResult.testRepoData[index];

        const testRepoDatass = {
          Id: data.testRepositoryId,
          OnlineDataId: data.testRepositoryId,
          ProjectId: null,
          ProjectName: data.projectName,
          SupplierName: data.supplier,
          MaterialClass: data.materialClass,
          Grade: data.grade,
          Quantity: data.quantity,
          MaterialName: data.material,
          MaterialId: null,
          BrandName: data.brandName,
          BrandApprovedName: data.isBrandApproved ? 'Approved' : 'Not Approved',
          BrandApprovedId: null,
          TestTypeName: data.testType,
          TestTypeId: data?.testType ?? 0,
          TestName: data.testNames,
          TestValue: null,

          ProcurmentName: data.procurementBy,
          ProcurmentId: null,
          Contractor: data.contractorName,
          WorkOrder: data.workOrder,
          Time: null,
          Date: data.date,
          ImagePath1: '',
          ImagePath2: '',
          ImagePath3: '',
          Attachment: data.attachment,
          MultipleImage: null,
          Camera: null,
          Status: data.status,
          Comment: data.remark,
          ENTRY_TYPE: Enums.TESTREPO_ENTRY_TYPE.ONLINE_HISTORY,
          TestResult: [],
        };

        if (data.testNames) {
          data.testNames.forEach(_childData => {
            testRepoDatass.TestResult.push({
              Id: _childData.testRepositoryId,
              MasterId: _childData.testRepositoryId,
              TestName: _childData.name,
              TestValue: _childData.value,
              TestResult: _childData.result,
              TestRemark: _childData.remark,
            });
          });
        }

        dataList.push(testRepoDatass);
      }

      setTestRepoList(dataList);

      setIsDataLoading(false);

      return;
    }

    let orderBy = 'Id DESC';
    let filters = '';

    switch (type) {
      case Enums.TESTREPO_LIST_TYPE.OFFLINE_ENTRY:
        filters = `
          (
            ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.OFFLINE_ENTRY}'  
            OR 
            (
              ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.REJECTED_CONTRACTOR}' 
              AND Status = ${Enums.LIST_STATUS.COMPLIANCE}
            )
            OR 
            (
              ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.DOWNLOADED_PMC}' 
               AND Status  IN  ( ${Enums.LIST_STATUS.APPROVED} , ${Enums.LIST_STATUS.REJECT} )
              
            )           
          )
        `;
        break;

      case Enums.TESTREPO_LIST_TYPE.REJECTED_CONTRACTOR:
        filters = `
          (
            ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.REJECTED_CONTRACTOR}'             
            AND NOT Status = ${Enums.LIST_STATUS.COMPLIANCE}
          )
        `;
        break;

      case Enums.TESTREPO_LIST_TYPE.PENDING_VERIFICATION_PMC:
        filters = `ENTRY_TYPE = '${Enums.TESTREPO_ENTRY_TYPE.DOWNLOADED_PMC}'  AND Status NOT IN  ( ${Enums.LIST_STATUS.APPROVED} , ${Enums.LIST_STATUS.REJECT} ) `;

        break;

      default:
        filters = '';
        break;
    }

    await SqliteHelper.getTestRepoList(filters, orderBy)
      .then(async data => {
        setTestRepoList(data);
      })
      .catch(error => {
        setError(error.toString());
      })
      .finally(() => {
        setIsDataLoading(false);
      });
  };
  console.log(testRepoList);
  useEffect(() => {
    async function getGeoFensList() {
      await getTestRepoFromDataBase();
    }

    getGeoFensList();
  }, []);

  return [
    testRepoList,
    isDataLoading,
    error,
    handleDelete,
    handleEdit,
    handleRefresh,
    type,
    onHistoryPress,
    handleApprove,
    handleReject,
    hanldleAttachment,
    onImageSelected,
    handleCompliance,
    handleReamrk,
  ];
}
