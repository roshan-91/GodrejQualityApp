import React, {useState} from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  Linking,
  Text,
} from 'react-native';
import GlobalStyle from '../../constants/GlobalStyle';
import PrimaryText from '../UI/PrimaryText';
import * as DateTimeHelper from '../../utils/datetime.utils';
import CameraModel from './../UI/CameraModel';
import ImageViewer from './../UI/ImageViewer';
import {colors, fullWidth} from '../../utils/theme';
import Environment from '../../constants/Environment'; //  your BASE URL config

export default function LidarNCHistory_Item({item}) {
  console.log('HistoryItem', item);

  const [isImageModel1Open, setIsImageModel1Open] = useState(false);
  const [isImageModel2Open, setIsImageModel2Open] = useState(false);
  const [isImageModel3Open, setIsImageModel3Open] = useState(false);

  let imagePath1 = item.imagePath1;
  let imagePath2 = item.imagePath2;
  let imagePath3 = item.imagePath3;
  if (item.oprationPerformed === 'compliance') {
    imagePath1 = item.compliancePath1;
    imagePath2 = item.compliancePath2;
    imagePath3 = item.compliancePath3;
  }

  let headerTitle = 'Created By';
  if (item.oprationPerformed === 'compliance') headerTitle = 'Compliance By';
  if (item.oprationPerformed === 'rejected') headerTitle = 'Rejected By';
  if (item.oprationPerformed === 'approve') headerTitle = 'Approved By';

  let bodyContent = (
    <>
      <PrimaryText>
        Activity : <PrimaryText isSemiBold> {item.activityNCName} </PrimaryText>
      </PrimaryText>
      <PrimaryText>
        NC : <PrimaryText isSemiBold>{item.sectionName}</PrimaryText>
      </PrimaryText>
    </>
  );
  if (item.oprationPerformed === 'compliance') {
    bodyContent = (
      <>
        <PrimaryText>
          Root Cause <PrimaryText isSemiBold> : {item.rootCause}</PrimaryText>
        </PrimaryText>
        <PrimaryText>
          Correction :{' '}
          <PrimaryText isSemiBold>{item.correctiveAction}</PrimaryText>
        </PrimaryText>
        <PrimaryText>
          Corrective Action :
          <PrimaryText isSemiBold> {item.prventiveAction}</PrimaryText>
        </PrimaryText>
      </>
    );
  }
  if (item.oprationPerformed === 'rejected') {
    bodyContent = (
      <PrimaryText isBold>
        <PrimaryText>Reason</PrimaryText> : {item.reason}
      </PrimaryText>
    );
  }

  // ✅ check for PDF attachments in JSON
  const pdfAttachments =
    item?.liderAttachemnts?.filter(att =>
      att.attachmentFilePath?.toLowerCase().endsWith('.pdf'),
    ) || [];

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.headerCard}>
        <PrimaryText paddingLeft={4}>
          {headerTitle} :{' '}
          <PrimaryText paddingLeft={4} isSemiBold>
            {item.insertedby}
          </PrimaryText>
          <PrimaryText paddingLeft={4} isSemiBold>
            {item.employeeName}
          </PrimaryText>
        </PrimaryText>
        <PrimaryText paddingLeft={4} size_12>
          On
          <PrimaryText isSemiBold>
            {' '}
            {DateTimeHelper.ConvertToUserFormatWithTime(item.insertedOn)}
          </PrimaryText>
        </PrimaryText>
      </View>

      {/* Body */}
      <View>{bodyContent}</View>

      {/* Images */}
      <View style={styles.imageContainer}>
        {imagePath1 && (
          <TouchableOpacity onPress={() => setIsImageModel1Open(true)}>
            <ImageViewer style={styles.image} imagePath={imagePath1} />
            <CameraModel
              isVisible={isImageModel1Open}
              disabled={true}
              onClosePressed={() => setIsImageModel1Open(false)}
              defaultImage={imagePath1}
            />
          </TouchableOpacity>
        )}
        {imagePath2 && (
          <TouchableOpacity onPress={() => setIsImageModel2Open(true)}>
            <ImageViewer style={styles.image} imagePath={imagePath2} />
            <CameraModel
              isVisible={isImageModel2Open}
              disabled={true}
              onClosePressed={() => setIsImageModel2Open(false)}
              defaultImage={imagePath2}
            />
          </TouchableOpacity>
        )}
        {imagePath3 && (
          <TouchableOpacity onPress={() => setIsImageModel3Open(true)}>
            <ImageViewer style={styles.image} imagePath={imagePath3} />
            <CameraModel
              isVisible={isImageModel3Open}
              disabled={true}
              onClosePressed={() => setIsImageModel3Open(false)}
              defaultImage={imagePath3}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* PDFs */}
      {pdfAttachments.length > 0 && (
        <View style={{marginTop: 10}}>
          {pdfAttachments.map((pdf, index) => {
            const fileName = pdf.attachmentFilePath.split('/').pop();
            const pdfUrl = `${Environment.Backend_URL_IMAGE}${pdf.attachmentFilePath}`;

            return (
              <TouchableOpacity
                key={index}
                style={styles.pdfContainer}
                onPress={() => Linking.openURL(pdfUrl)}>
                <Image
                  // source={require('../../assets/pdf-icon.png')}
                  style={styles.pdfIcon}
                />
                <Text style={styles.pdfText}>📄 {fileName}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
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
  pdfContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
    backgroundColor: '#f3f3f3',
    borderRadius: 4,
    marginBottom: 6,
  },
  pdfIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
    tintColor: colors.pri,
  },
  pdfText: {
    color: colors.pri,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
