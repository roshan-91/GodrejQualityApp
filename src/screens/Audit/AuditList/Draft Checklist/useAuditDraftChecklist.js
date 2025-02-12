import {useEffect, useState} from 'react';
import * as SqliteHelper from '../../../../utils/localStorage/sqlite.utils';
import * as AuditServices from '../../../../services/AuditUpload.service';
import {useSelector} from 'react-redux';
import {handleError, handleSuccess} from '../../../../utils/flashMsg';
import {Alert} from 'react-native';
import {zip} from 'react-native-zip-archive';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';

export default useDraftChecklist = () => {
  const SessionData = useSelector(state => state.Session);
  const [checklist, setCheckList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [btnIsLoading, setBtnIsLoading] = useState(false);

  const handleZipChecklist = async () => {
    try {
      const jsonPath = `${RNFS.DocumentDirectoryPath}/checklist.json`;
      const zipPath = `${RNFS.DocumentDirectoryPath}/checklist.zip`;

      await RNFS.writeFile(
        jsonPath,
        JSON.stringify(checklist, null, 2),
        'utf8',
      );

      await zip(jsonPath, zipPath);
      if (!zipPath) {
        Alert.alert('Error', 'Failed to generate ZIP file.');
        return;
      }

      const options = {
        url: `file://${zipPath}`,
        type: 'application/zip',
        title: 'Share Checklist ZIP',
        message: 'Here is the checklist ZIP file.',
      };

      await Share.open(options);
    } catch (error) {
      handleError('Error while creating ZIP', error.toString());
    }
  };

  const handleDeleteCheckList = async item => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this item?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Yes',
          onPress: async () => {
            try {
              await SqliteHelper.deleteAuditChild(item.Id);
              getAuditCheckListFromDatabase();
            } catch (e) {
              handleError('Error While Deleting Data', e.toString());
            }
          },
        },
      ],
      {cancelable: false},
    );
  };

  const handleItemUpload = async item => {
    try {
      const res = await AuditServices.UploadAuditDetails_single_child(
        item,
        'insert',
        SessionData.UserId,
      );

      if (res.success) {
        await SqliteHelper.deleteAuditChild(item.Id);
        getAuditCheckListFromDatabase();
      } else {
        handleError(`Upload failed for item ${item.Id}:`, res);
      }
    } catch (error) {
      handleError(`Error uploading item ${item.Id}:`, error);
    }
  };

  const handleDelImg = async (data, imgIndex) => {
    try {
      await SqliteHelper.updateAuditChildImagePath(data.Id, imgIndex);
      getAuditCheckListFromDatabase();
    } catch (e) {
      handleError('Error', e.toString());
    }
  };

  const handleUpload = async () => {
    setBtnIsLoading(true);
    try {
      await Promise.all(
        checklist.map(async item => {
          try {
            await handleItemUpload(item);
          } catch (error) {
            handleError(`Error uploading item ${item.Id}:`, error);
          }
        }),
      );
      handleSuccess('All possible uploads attempted!');
    } catch (error) {
      handleError('Unexpected error in handleUpload:', error);
    } finally {
      setBtnIsLoading(false);
    }
  };

  const getAuditCheckListFromDatabase = async () => {
    setIsLoading(true);
    let filters = `Status = 0`;
    const temp = await SqliteHelper.getAuditChecklist_child_all(filters);
    setCheckList(temp);
    setIsLoading(false);
  };

  useEffect(() => {
    getAuditCheckListFromDatabase();
  }, []);

  return [
    checklist,
    isLoading,
    handleUpload,
    btnIsLoading,
    handleDelImg,
    handleItemUpload,
    handleDeleteCheckList,
    handleZipChecklist,
  ];
};
