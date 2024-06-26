import React from 'react';
import { StyleSheet, Dimensions, View } from 'react-native';
import Pdf from 'react-native-pdf';
import Header from './Header';
import { colors } from '../../utils/theme';

const PdfView = () => {
    const source = { uri: 'https://pii.or.id/uploads/dummies.pdf'};
    return (
        <View style={styles.container}>
            <Header title={"PDF Viewer"}/>
            <Pdf
             trustAllCerts={false}
                source={{uri:'https://www.antennahouse.com/hubfs/xsl-fo-sample/pdf/basic-link-1.pdf'}}
                onLoadComplete={(numberOfPages,filePath) => {
                    console.log(`Number of pages: ${numberOfPages}`);
                }}
                onPageChanged={(page,numberOfPages) => {
                    console.log(`Current page: ${page}`);
                }}
                onError={(error) => {
                    console.log(error);
                }}
                onPressLink={(uri) => {
                    console.log(`Link pressed: ${uri}`);
                }}
                style={styles.pdf}
                enablePaging={true}
                enableDoubleTapZoom
                progressContainerStyle={{backgroundColor:"#eee"}}/>
        </View>
    )
}

export default PdfView

const styles = StyleSheet.create({
container: {
    flex: 1,
   
},
pdf: {
    flex:1,
    width:Dimensions.get('window').width,
    height:Dimensions.get('window').height,
    
   
}
});