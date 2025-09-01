import {Platform, Alert} from 'react-native';
import RNFetchBlob from 'react-native-blob-util';
import {requestStoragePermission} from './permissions';
import {handleError} from './flashMsg';
import Environment from '../constants/Environment';

export const pdfDownloadFunction = async url => {
  const hasPermission = await requestStoragePermission();
  if (!hasPermission) return;

  try {
    const isServerImage = url.includes('ContentFiles');
    const fileURI = isServerImage
      ? `${Environment.Backend_URL_IMAGE}${url}`
      : url;

    const {config, fs} = RNFetchBlob;
    const downloads = fs.dirs.DownloadDir || fs.dirs.DocumentDir;

    let fileName = url.split('/').pop() || 'downloaded.pdf';
    if (!fileName.endsWith('.pdf')) {
      fileName += '.pdf';
    }
    fileName = fileName.replace(/[^a-zA-Z0-9.\-_]/g, '_');

    const filePath = `${downloads}/${fileName}`;

    const res = await config({
      fileCache: true,
      path: filePath,
      IOSBackgroundTask: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        path: filePath,
        description: 'Downloading PDF document',
        mime: 'application/pdf',
        mediaScannable: true,
        title: fileName,
      },
    }).fetch('GET', fileURI);

    Alert.alert('Success', 'PDF downloaded successfully!');
  } catch (err) {
    console.error('Download error:', err);
    handleError('Error', err.message || 'Download failed');
  }
};
