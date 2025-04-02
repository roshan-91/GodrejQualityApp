import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Image,
  Alert,
  Platform,
} from 'react-native';
import GlobalStyle from '../../../constants/GlobalStyle';

import * as DateTimeHelper from '../../../utils/datetime.utils';
import CameraModel from '../../UI/CameraModel';
import ImageViewer from '../../UI/ImageViewer';
import {colors, fullWidth} from '../../../utils/theme';
import PrimaryText from '../../UI/PrimaryText';
import Environment from '../../../constants/Environment';
import RNFetchBlob from 'react-native-blob-util';

export default function TestRepoHistory_Item({item}) {
  const [isImageModel1Open, setIsImageModel1Open] = useState(false);
  const [isImageModel2Open, setIsImageModel2Open] = useState(false);
  const [isImageModel3Open, setIsImageModel3Open] = useState(false);

  let imagePath1 = item.gplImagePath1;
  let imagePath2 = item.gplImagePath2;
  let imagePath3 = item.gplImagePath3;
  if (item.status === 4 || item.status === 1) {
    imagePath1 = item.contractorImagePath1;
    imagePath2 = item.contractorImagePath2;
    imagePath3 = item.contractorImagePath3;
  }

  let headerTitle = 'Created By';
  if (item.status === 1) {
    // return <></>;
    headerTitle = 'Created By';
  }
  if (item.status === 2) {
    headerTitle = 'Rejected By';
  }
  if (item.status === 3) {
    headerTitle = 'Approved By';
  }
  if (item.status === 4) {
    headerTitle = 'Compliance By';
  }

  const getFileName = path => {
    return path.split('/').pop().split('\\').pop();
  };

  const downloadPdf = async () => {
    let uri = Environment.Backend_URL_IMAGE + item.attachment;
    const fileName = getFileName(item.attachment);

    const {dirs} = RNFetchBlob.fs;
    const path =
      Platform.OS === 'ios'
        ? `${dirs.DocumentDir}/${fileName}`
        : `${dirs.DownloadDir}/${fileName}`;

    try {
      const res = await RNFetchBlob.config({
        fileCache: true,
        path: path,
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          title: fileName, // Show actual file name
          description: 'Your file is downloading...',
          mime: 'application/pdf',
          path: path,
        },
      }).fetch('GET', uri);

      Alert.alert('Success', `File downloaded to: ${res.path()}`);
    } catch (error) {
      console.error('Download error:', error);
      Alert.alert('Error', 'Failed to download PDF');
    }
  };

  let bodyContent = (
    <>
      <>
        <PrimaryText isBold>
          <PrimaryText>Remark</PrimaryText> :{' '}
          {item.remark ? item.remark : '---'}
        </PrimaryText>
      </>
    </>
  );

  return (
    <View style={styles.root}>
      <View style={styles.headerCard}>
        <PrimaryText paddingLeft={4}>
          {headerTitle} :{' '}
          <PrimaryText paddingLeft={4} isSemiBold>
            {item.employeeName}
          </PrimaryText>
        </PrimaryText>
        <PrimaryText paddingLeft={4} size_12>
          On
          <PrimaryText isSemiBold>
            {' '}
            {DateTimeHelper.ConvertToUserFormatWithTime(item.backupDate)}
          </PrimaryText>
        </PrimaryText>
      </View>
      <View>{bodyContent}</View>
      <View style={styles.imageContainer}>
        {imagePath1 && (
          <TouchableOpacity
            activeOpacity={0.4}
            onPress={() => {
              setIsImageModel1Open(true);
            }}>
            <ImageViewer style={styles.image} imagePath={imagePath1} />
            <CameraModel
              isVisible={isImageModel1Open}
              disabled={true}
              onClosePressed={() => {
                setIsImageModel1Open(false);
              }}
              defaultImage={imagePath1}
            />
          </TouchableOpacity>
        )}
        {imagePath2 && (
          <TouchableOpacity
            activeOpacity={0.4}
            onPress={() => {
              setIsImageModel2Open(true);
            }}>
            <ImageViewer style={styles.image} imagePath={imagePath2} />
            <CameraModel
              isVisible={isImageModel2Open}
              disabled={true}
              onClosePressed={() => {
                setIsImageModel2Open(false);
              }}
              defaultImage={imagePath2}
            />
          </TouchableOpacity>
        )}
        {imagePath3 && (
          <TouchableOpacity
            activeOpacity={0.4}
            onPress={() => {
              setIsImageModel3Open(true);
            }}>
            <ImageViewer style={styles.image} imagePath={imagePath3} />
            <CameraModel
              isVisible={isImageModel3Open}
              disabled={true}
              onClosePressed={() => {
                setIsImageModel3Open(false);
              }}
              defaultImage={imagePath3}
            />
          </TouchableOpacity>
        )}
      </View>
      <View>
        <TouchableOpacity onPress={downloadPdf}>
          <PrimaryText paddingLeft={4} size_12>
            Attachemnt :
            <PrimaryText size_12 isSemiBold isColor={colors.btn}>
              {' '}
              {getFileName(item.attachment)}
            </PrimaryText>
          </PrimaryText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'white',
    borderColor: colors.pri,
    borderWidth: 1.2,
    borderRadius: 4,
    width: fullWidth * 0.9,
    padding: 8,
  },
  headerCard: {
    borderBottomWidth: 1.8,
    paddingBottom: 8,
    borderColor: colors.blue_grey_100,
    marginBottom: 8,
  },
  imageContainer: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    marginVertical: 10,
    justifyContent: 'space-around',
  },
  image: {
    flex: 1,
    width: fullWidth * 0.28,
    height: 120,
    borderRadius: 4,
    resizeMode: 'cover',
    flexShrink: 1,
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1,
  },
});
