import React from 'react';
import { StyleSheet, Dimensions, View } from 'react-native';
import Pdf from 'react-native-pdf';
import Header from './Header';
import { colors } from '../../utils/theme';
import SafeView from './SafeView';
import Environment from '../../constants/Environment';
import PrimaryText from './PrimaryText';
import { handleError } from '../../utils/flashMsg';

const PdfView = ({route}) => {
    const {pdfData} = route.params
 
    const source =Environment.Backend_URL_IMAGE+ pdfData;
    console.log(source)

    return (
        <SafeView style={styles.container}>
            <Header title={"PDF Viewer"}/>
            {
                pdfData=='' || pdfData==null || pdfData == undefined  ? 
                (<View>
<PrimaryText isSemiBold paddingTop={30} isCenter>No Pdf Found.</PrimaryText>
                </View>):(   <Pdf
             trustAllCerts={false}
                source={{uri:source}}
                onLoadComplete={(numberOfPages,filePath) => {
                    console.log(`Number of pages: ${numberOfPages}`);
                }}
                onPageChanged={(page,numberOfPages) => {
                    console.log(`Current page: ${page}`);
                }}
                onError={(error) => {
                    handleError("Error", "Load PDF Failed")
                }}
                onPressLink={(uri) => {
                    console.log(`Link pressed: ${uri}`);
                }}
                style={styles.pdf}
                enablePaging={true}
                enableDoubleTapZoom
                progressContainerStyle={{backgroundColor:"#eee"}}/>)
            }
         
        </SafeView>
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