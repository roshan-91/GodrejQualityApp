import {
  FlatList,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import useSOPList from './useSOPList';
import SafeView from '../../../components/UI/SafeView';
import PrimaryText from '../../../components/UI/PrimaryText';
import GlobalStyle from '../../../constants/GlobalStyle';
import {colors, fullHeight, fullWidth} from '../../../utils/theme';
import VideoPlayer from '../../../components/UI/VideoPlayer';

import Header from '../../../components/UI/Header';

const SOPList = ({navigation, route}) => {
  const [
    data,
    handleSearch,
    filteredData,
    handleDownloadPdf,
    loading,
    handleCTQ,
    formValues,
  ] = useSOPList(navigation, route);

  let mainContent = (
    <View>
      <View>
        {filteredData?.map((item, index) => {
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
            <TouchableOpacity
              // onPress={() => handleCTQ(item)}
              key={index}
              style={[styles.card, {backgroundColor: bg}]}>
              <PrimaryText size_14 key={'ctq' + index} isSemiBold isWhite>
                {item.ctq}
              </PrimaryText>
            </TouchableOpacity>
          );
        })}
      </View>
      <TouchableOpacity style={styles.pdf} onPress={handleDownloadPdf}>
        <PrimaryText isWhite isSemiBold>
          Open SOP
        </PrimaryText>
      </TouchableOpacity>
      <TouchableOpacity style={styles.pdf} onPress={handleCTQ}>
        <PrimaryText isWhite isSemiBold>
          Open Checklist
        </PrimaryText>
      </TouchableOpacity>
      <View style={styles.videoCard}>
        {data?.length > 0 && <VideoPlayer path={data[0]} />}
      </View>
    </View>
  );
  if (filteredData?.length == 0 || filteredData == undefined) {
    mainContent = (
      <View>
        <PrimaryText isSemiBold paddingTop={40} isCenter>
          No CTQ Found.
        </PrimaryText>
        <Image
          source={require('../../../assets/images/nodatafound.png')}
          style={{
            height: fullHeight * 0.4,
            width: fullWidth * 0.8,
            objectFit: 'contain',
            alignSelf: 'center',
          }}
        />
      </View>
    );
  }

  return (
    <SafeView>
      <Header title={'SOP Details'} />
      <ScrollView style={styles.root}>
        <View style={{paddingTop: 12}}>
          <PrimaryText isSemiBold>
            Stage : {formValues.Stage.value.Name}
          </PrimaryText>
          <PrimaryText isSemiBold>
            Sub Stage : {formValues.SubStage.value.Name}
          </PrimaryText>
          <PrimaryText isSemiBold>
            Category : {formValues.Category.value.Name}
          </PrimaryText>
        </View>
        <View style={{flexDirection: 'row'}}>
          <View style={styles.radioCard}>
            <View
              style={[styles.radio, {backgroundColor: colors.cadmiumRed}]}
            />
            <PrimaryText>Fatal</PrimaryText>
          </View>
          <View style={styles.radioCard}>
            <View style={[styles.radio, {backgroundColor: colors.warning}]} />
            <PrimaryText>Major</PrimaryText>
          </View>

          <View style={styles.radioCard}>
            <View style={[styles.radio, {backgroundColor: colors.Persimmon}]} />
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

        {loading ? (
          <View style={styles.loader}>
            <ActivityIndicator size={80} color={colors.pri} />
          </View>
        ) : (
          <View>{mainContent}</View>
        )}
      </ScrollView>
    </SafeView>
  );
};

export default SOPList;

const styles = StyleSheet.create({
  root: {
    flex: 1,

    paddingHorizontal: 20,
    backgroundColor: colors.bg,
  },
  videoCard: {
    paddingTop: 12,
    paddingBottom: 28,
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
  pdf: {
    marginTop: 12,
    // borderWidth:1.2,

    width: 140,
    padding: 8,
    borderRadius: 4,
    backgroundColor: colors.green_300,
  },
  radio: {
    height: 12,
    width: 12,
    borderRadius: 20,

    marginRight: 4,
  },
  radioCard: {
    flexDirection: 'row',
    paddingTop: 12,
    alignItems: 'center',
    paddingLeft: 14,
  },
});
