import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import GlobalStyle from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import Enums from '../../constants/Enums';
import * as DateTimeHelper from '../../utils/datetime.utils';
import CameraModel from '../UI/CameraModel';
import ImageViewer from '../UI/ImageViewer';
import {colors, fullWidth} from '../../utils/theme';
import PrimaryText from '../UI/PrimaryText';

export default function PMCheckFailedHistory_Item({item}) {
  const [isImageModel1Open, setIsImageModel1Open] = useState(false);
  const [isImageModel2Open, setIsImageModel2Open] = useState(false);
  const [isImageModel3Open, setIsImageModel3Open] = useState(false);

  // console.log('====================================');
  // console.log(item);
  // console.log('====================================');
  let date = item.backupDate;
  let imagePath1 = item.rejectedImagePath1;
  let imagePath2 = item.rejectedImagePath2;
  let imagePath3 = item.rejectedImagePath3;
  if (item.opration === 'AuditFix') {
    imagePath1 = item.attachmentFile1Path;
    imagePath2 = item.attachmentFile2Path;
    imagePath3 = item.attachmentFile3Path;
  }

  let headerTitle = 'Created By';
  if (item.opration === 'insert') {
    //return <></>;
    headerTitle = 'Created By';

    imagePath1 = item.attachmentFile1Path;
    imagePath2 = item.attachmentFile2Path;
    imagePath3 = item.attachmentFile3Path;
    date = item?.insertedOn;
  }
  if (item.opration === 'AuditFix') {
    headerTitle = 'Compliance By';
    date = item?.fixedOn;
  }
  if (item.opration === 'AuditReject') {
    headerTitle = 'Rejected By';
    date = item?.rejectedOn;
  }
  if (item.opration === 'approve') {
    headerTitle = 'Approved By';
    date = item?.approvedOn;
  }

  let bodyContent = (
    <>
      <Text style={styles.headerTextSecondary}>
        <Text style={{fontFamily: 'open-sans-bold'}}>Activity</Text> :{' '}
        {item.activityNCName}
      </Text>
      <Text style={styles.headerTextSecondary}>
        <Text style={{fontFamily: 'open-sans-bold'}}>NC</Text> : {item.ncName}
      </Text>
    </>
  );
  if (item.opration === 'insert') {
    bodyContent = (
      <>
        <Text style={styles.headerTextSecondary}>
          <Text style={{fontFamily: 'open-sans-bold'}}>
            Remarks : {item.pmcDescription}
          </Text>
        </Text>
      </>
    );
  }
  if (item.opration === 'AuditFix') {
    bodyContent = (
      <>
        <Text style={styles.headerTextSecondary}>
          <Text style={{fontFamily: 'open-sans-bold'}}>Root Cause</Text> :{' '}
          {item.rootCase}
        </Text>
        <Text style={styles.headerTextSecondary}>
          <Text style={{fontFamily: 'open-sans-bold'}}>Correction</Text> :{' '}
          {item.correctiveAction}
        </Text>
        <Text style={styles.headerTextSecondary}>
          <Text style={{fontFamily: 'open-sans-bold'}}>Corrective Action</Text>{' '}
          : {item.correction}
        </Text>
      </>
    );
  }
  if (item.opration === 'AuditReject') {
    bodyContent = (
      <>
        <Text style={styles.headerTextSecondary}>
          <Text style={{fontFamily: 'open-sans-bold'}}>Reason</Text> :{' '}
          {item.rejectReason}
        </Text>
      </>
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.headerCard}>
        <PrimaryText paddingLeft={4}>
          {headerTitle} :{' '}
          <PrimaryText paddingLeft={4} isSemiBold>
            {item.oprationByName}
          </PrimaryText>
        </PrimaryText>
        <PrimaryText paddingLeft={4} size_12>
          On
          <PrimaryText isSemiBold>
            {' '}
            {DateTimeHelper.ConvertToUserFormatWithTime(date)}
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
    width: fullWidth * 0.4,
    height: 120,
    borderRadius: 4,
    resizeMode: 'cover',
    flexShrink: 1,
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1,
  },
});
