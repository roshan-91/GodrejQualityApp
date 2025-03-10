import {useEffect, useState} from 'react';
import * as SqliteHelper from '../../../../utils/localStorage/sqlite.utils';
import * as AuditServices from '../../../../services/AuditUpload.service';
import {useSelector} from 'react-redux';
import {handleError, handleSuccess} from '../../../../utils/flashMsg';
import {Alert} from 'react-native';
import {zip} from 'react-native-zip-archive';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import {launchImageLibrary} from 'react-native-image-picker';
import * as ImageCompressor from 'react-native-compressor';

export default useDraftChecklist = () => {
  const SessionData = useSelector(state => state.Session);
  const [checklist, setCheckList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [btnIsLoading, setBtnIsLoading] = useState(false);
  const [imgZoomModal, setImgZoomModel] = useState(false);
  const [modalData, setModalData] = useState('');

  const handleZoomImage = item => {
    setImgZoomModel(true);
    setModalData(item);
  };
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

  const hanldeGallery = async item => {
    console.log(item);
    try {
      if (item.ImagePath1 || item.ImagePath2 || item.ImagePath3) {
        handleError('Error', 'You must first delete all existing images.');
        return;
      }

      let options = {
        storageOptions: {
          skipBackup: true,
          path: 'images',
        },
      };

      const image = await launchImageLibrary(options);

      if (image.didCancel) {
        return; // Exit if the user cancels the selection
      }

      const uri = image.assets?.[0]?.uri;
      if (!uri) {
        throw new Error('Image URI is undefined or invalid');
      }

      const fileExtension = uri.split('.').pop().toLowerCase();

      const result = await ImageCompressor.Image.compress(uri);
      console.log(result);

      if (['jpg', 'jpeg', 'png'].includes(fileExtension)) {
        await SqliteHelper.updateAuditChildImagePath(
          item.Id,
          'ImagePath1',
          result,
        );
        await getAuditCheckListFromDatabase();
      } else {
        Alert.alert(
          'Error',
          'Only .jpg, .jpeg, and .png formats are supported',
        );
      }
    } catch (error) {
      console.error('handleGallery Error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  const handleItemUpload = async item => {
    if (
      item.Answer === 'FAIL' &&
      !(item.ImagePath1 || item.ImagePath2 || item.ImagePath3)
    ) {
      handleError(
        'Error ',
        `Item ${item.ItemId}: At least one image is required.`,
      );
      return;
    }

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
        handleError(`Upload failed for item ${item.ItemId}:`, res.errorMessage);
      }
    } catch (error) {
      handleError(`Error uploading item ${item.ItemId}:`, error);
    }
  };

  const handleDelImg = async (data, imgIndex) => {
    try {
      await SqliteHelper.updateAuditChildImagePath(data.Id, imgIndex, '');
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
          } catch (uploadError) {
            handleError(
              `Error uploading item ${item.ItemId}: ${
                uploadError.message || uploadError
              }`,
            );
          }
        }),
      );
    } catch (error) {
      handleError('Upload Error', error.message || error);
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
    hanldeGallery,
    imgZoomModal,
    setImgZoomModel,
    handleZoomImage,
    modalData,
  ];
};
