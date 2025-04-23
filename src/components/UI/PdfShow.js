import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SafeView from './SafeView';
import Header from './Header';
import PrimaryText from './PrimaryText';
import Environment from '../../constants/Environment';
import Pdf from 'react-native-pdf';
import {fullHeight, fullWidth} from '../../utils/theme';
import {handleError} from '../../utils/flashMsg';

const PdfShow = ({route}) => {
  const {data, url} = route.params;

  const isDataValid = data !== null && data !== undefined && data !== '';
  const isUrlValid = url !== null && url !== undefined && url !== '';

  const source = isDataValid
    ? Environment.Backend_URL_IMAGE + data
    : isUrlValid
    ? url
    : null;

  return (
    <SafeView style={styles.root}>
      <Header title={'PDF View'} />
      <View style={styles.mainContent}>
        {!source ? (
          <PrimaryText isSemiBold paddingTop={30} isCenter>
            No PDF found. Please check the link or file.
          </PrimaryText>
        ) : (
          <Pdf
            trustAllCerts={false}
            source={{uri: source}}
            onLoadComplete={(numberOfPages, filePath) => {
              console.log(`Number of pages: ${numberOfPages}`);
            }}
            onPageChanged={(page, numberOfPages) => {
              console.log(`Current page: ${page}`);
            }}
            onError={error => {
              console.log('PDF Load Error:', error);
              handleError('Error', 'Failed to load PDF.');
            }}
            onPressLink={uri => {
              console.log(`Link pressed: ${uri}`);
            }}
            style={styles.pdf}
            enablePaging={true}
            enableDoubleTapZoom
            progressContainerStyle={{backgroundColor: '#eee'}}
          />
        )}
      </View>
    </SafeView>
  );
};

export default PdfShow;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  mainContent: {
    flex: 1,
  },
  pdf: {
    flex: 1,
    width: fullWidth,
    height: fullHeight,
  },
});
