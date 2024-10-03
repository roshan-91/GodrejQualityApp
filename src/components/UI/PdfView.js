import React from 'react'
import {
  StyleSheet,
  Dimensions,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native'

import Header from './Header'
import {colors} from '../../utils/theme'
import SafeView from './SafeView'
import Environment from '../../constants/Environment'
import PrimaryText from './PrimaryText'
import {handleError} from '../../utils/flashMsg'
import AntDesign from 'react-native-vector-icons/AntDesign'
import {RouteName} from '../../constants/RouteName'

const PdfView = ({route, navigation}) => {
  const {pdfData} = route.params

  function getFileName (filePath) {
    const fileName = filePath.split('/').pop()
    return fileName.length > 40 ? fileName.substring(0, 40) + '...' : fileName
  }

  return (
    <SafeView style={styles.container}>
      <Header title={'PDF Viewer'} />
      <View style={styles.mainContainer}>
        <FlatList
          data={pdfData}
          renderItem={({item, index}) => {
            let fileName = getFileName(item)
            return (
              <TouchableOpacity
                style={{
                  marginTop: 8,
                  borderWidth: 1.2,
                  paddingHorizontal: 8,
                  borderColor: colors.btn,
                  borderRadius: 4,
                  paddingVertical: 12,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
                onPress={() =>
                  navigation.navigate(RouteName.PdfShow, {data: item})
                }>
                <PrimaryText isSemiBold>{fileName}</PrimaryText>
                <View>
                  <AntDesign
                    name={'arrowright'}
                    size={22}
                    color={colors.black}
                  />
                </View>
              </TouchableOpacity>
            )
          }}
        />
      </View>
    </SafeView>
  )
}

export default PdfView

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pdf: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  mainContainer: {
    flex: 1,
    padding: 16,
  },
})
