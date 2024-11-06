import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import SafeView from './SafeView'
import Header from './Header'
import PrimaryText from './PrimaryText'
import Environment from '../../constants/Environment'
import Pdf from 'react-native-pdf'
import {fullHeight, fullWidth} from '../../utils/theme'
import {handleError} from '../../utils/flashMsg'

const PdfShow = ({route}) => {
  const {data} = route.params
  const source = Environment.Backend_URL_IMAGE + data

  return (
    <SafeView style={styles.root}>
      <Header title={'Pdf View'} />
      <View style={styles.mainContent}>
        {data == '' || data == null || data == undefined ? (
          <View>
            <PrimaryText isSemiBold paddingTop={30} isCenter>
              No Pdf Found.
            </PrimaryText>
          </View>
        ) : (
          <Pdf
            trustAllCerts={false}
            source={{uri: source}}
            onLoadComplete={(numberOfPages, filePath) => {
              console.log(`Number of pages: ${numberOfPages}`)
            }}
            onPageChanged={(page, numberOfPages) => {
              console.log(`Current page: ${page}`)
            }}
            onError={error => {
              handleError('Error', 'Load PDF Failed')
            }}
            onPressLink={uri => {
              console.log(`Link pressed: ${uri}`)
            }}
            style={styles.pdf}
            enablePaging={true}
            enableDoubleTapZoom
            progressContainerStyle={{backgroundColor: '#eee'}}
          />
        )}
      </View>
    </SafeView>
  )
}

export default PdfShow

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
})
