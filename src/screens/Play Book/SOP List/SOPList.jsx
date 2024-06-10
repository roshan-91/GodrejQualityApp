import {FlatList, ScrollView, StyleSheet, TextInput, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import useSOPList from './useSOPList';
import SafeView from '../../../components/UI/SafeView';
import PrimaryText from '../../../components/UI/PrimaryText';
import GlobalStyle from '../../../constants/GlobalStyle';
import {colors} from '../../../utils/theme';
import VideoPlayer from '../../../components/UI/VideoPlayer';
import FadeInView from '../../../animation/FadeInView';

const SOPList = ({navigation, route}) => {
  const [data ,  handleSearch , filteredData , handleDownloadPdf] = useSOPList(navigation, route);

 console.log(data[0])
  return (
    <View style={styles.root}>
      <ScrollView>
        <View style={{flexDirection:"row" }}>
        <View style={styles.radioCard}>
          <View style={[styles.radio , {backgroundColor:colors.cadmiumRed}]}/>
          <PrimaryText>Fatal</PrimaryText>
        </View>
        <View style={styles.radioCard}>
          <View style={[styles.radio , {backgroundColor:colors.warning}]}/>
          <PrimaryText >Major</PrimaryText>
        </View>
       
        <View style={styles.radioCard}>
          <View style={[styles.radio , {backgroundColor:colors.Persimmon}]}/>
          <PrimaryText>Critical</PrimaryText>
        </View>
        </View>
        <PrimaryText paddingTop={16} isSemiBold isColor={colors.pri}>
          CTQ NAMES :{' '}
        </PrimaryText>

        <View>
          <TextInput
            placeholder="Search"
            style={styles.input}
            placeholderTextColor={colors.grayDark}
            onChangeText={handleSearch}
          />
        </View>
        <View>
          {filteredData.map((item, index) => {
            let bg = colors.white;
            if (item.severity == 'Major') {
              bg = colors.warning;
            }
            if (item.severity == 'Fatal') {
              bg = colors.cadmiumRed;
            }
            if (item.severity == 'Critical') {
              bg = colors.Persimmon;
            }
            return (
           
                <View style={[styles.card, {backgroundColor: bg}]}>
                  <PrimaryText size_16 key={'ctq' + index} isSemiBold isWhite>
                    {item.ctq}
                  </PrimaryText>
                </View>
   
            );
          })}
        </View>
        <TouchableOpacity style={styles.pdf} onPress={handleDownloadPdf} >
          <PrimaryText isWhite isSemiBold>Download SOP</PrimaryText>
        </TouchableOpacity>
        <View style={styles.videoCard}>
          {data.length > 0 &&  <VideoPlayer path={data[0]} /> }
         
        </View>
      </ScrollView>
    </View>
  );
};

export default SOPList;

const styles = StyleSheet.create({
  root: {
    flex: 1,

    paddingHorizontal: 20,
    backgroundColor:colors.bg
  },
  videoCard: {
    paddingTop: 12,
  },
  card: {
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  input: {
    height: 44,
    borderWidth: 1.2,
    borderRadius: 4,
    paddingLeft: 8,
    marginTop: 12,
  },
  pdf :{
    marginTop:12,
    borderWidth:1.2,
    borderColor:colors.pri,
    width:120,
    padding:8,
    borderRadius:4,
    backgroundColor:colors.green_300
  },
  radio:{
    height:12,
    width:12,
    borderRadius:20,
 
    marginRight:4
  },
  radioCard:{
    flexDirection:"row", 
    paddingTop:12,
    alignItems:'center',
    paddingLeft:14
  }
});
