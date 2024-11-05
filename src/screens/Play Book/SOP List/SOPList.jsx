import {
  FlatList,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Image,
  Linking,
} from 'react-native';
import React, {useState} from 'react';
import useSOPList from './useSOPList';
import SafeView from '../../../components/UI/SafeView';
import PrimaryText from '../../../components/UI/PrimaryText';
import GlobalStyle from '../../../constants/GlobalStyle';
import {
  colors,
  commonStyles,
  fullHeight,
  fullWidth,
} from '../../../utils/theme';

import Header from '../../../components/UI/Header';
import Feather from 'react-native-vector-icons/Feather';
import YoutubePlayersCardItem from '../../../components/UI/YoutubePlayerCardItem';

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

  let fatalColor = '#c10001';
  let criticalColor = '#fec001';
  let majorColor = '#9ac3e6';

  let mainContent = (
    <View style={{paddingBottom: 200}}>
      <View>
        {filteredData?.map((item, index) => {
          let bg = colors.white;
          console.log(item.severity);
          if (item.severity == 'Major') {
            bg = majorColor;
          }
          if (item.severity == 'Fatal') {
            bg = fatalColor;
          }
          if (item.severity == 'Critical') {
            bg = criticalColor;
          }
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.card,
                {
                  borderWidth: 1,
                  borderColor: bg,
                  flexDirection: 'row',
                },
                commonStyles.shadowElevation_5,
              ]}>
              <View
                style={[
                  {
                    backgroundColor: bg,
                    height: '100%',
                    width: 6,
                  },
                ]}
              />
              <View style={{paddingVertical: 4}}>
                <PrimaryText
                  paddingLeft={12}
                  paddingRight={6}
                  size_14
                  key={'ctq' + index}
                  isSemiBold>
                  {item.ctq}
                </PrimaryText>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingVertical: 20,
        }}>
        <TouchableOpacity
          style={[styles.pdf, commonStyles.shadowElevation_5]}
          onPress={handleDownloadPdf}>
          <PrimaryText isWhite isSemiBold>
            Open SOP
          </PrimaryText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.pdf, commonStyles.shadowElevation_5]}
          onPress={handleCTQ}>
          <PrimaryText isWhite isSemiBold>
            Open Checklist
          </PrimaryText>
        </TouchableOpacity>
      </View>

      <View style={styles.videoCard}>
        {data?.videoList !== undefined && data.videoList.length > 0 ? (
          <YoutubePlayersCardItem data={data?.videoList} />
        ) : (
          <PrimaryText isSemiBold isCenter paddingTop={12}>
            No Video Found
          </PrimaryText>
        )}
      </View>
    </View>
  );

  if (filteredData?.length == 0 || filteredData == undefined) {
    mainContent = (
      <View>
        <PrimaryText isSemiBold paddingTop={40} isCenter>
          The CTQ items are currently{'\n'}
          under development.{'\n'}
          Please check back soon.
        </PrimaryText>
      </View>
    );
  }

  return (
    <SafeView>
      <Header title={'SOP Details'} />
      <ScrollView style={styles.root}>
        <TouchableOpacity style={styles.rowContainer}>
          <View style={styles.itemContainer}>
            <TouchableOpacity style={styles.stageButton}>
              <PrimaryText isSemiBold>
                {formValues.Stage.value.Name}
              </PrimaryText>
            </TouchableOpacity>
            <View style={styles.iconContainer}>
              <Feather name={'chevrons-right'} size={24} color={colors.black} />
            </View>
          </View>

          <View style={styles.itemContainer}>
            <TouchableOpacity style={styles.subStageButton}>
              <PrimaryText isSemiBold>
                {formValues.SubStage.value.Name}
              </PrimaryText>
            </TouchableOpacity>
            <View style={styles.iconContainer}>
              <Feather name={'chevrons-right'} size={24} color={colors.black} />
            </View>
          </View>

          <View style={styles.itemContainer}>
            <TouchableOpacity style={styles.categoryButton}>
              <PrimaryText isSemiBold>
                {formValues.Category.value.Name}
              </PrimaryText>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
        <View
          style={{
            flexDirection: 'row',

            justifyContent: 'space-around',
            padding: 4,

            // marginTop: 12,
          }}>
          <View style={styles.radioCard}>
            <View
              style={[
                styles.radio,
                {backgroundColor: fatalColor},
                commonStyles.shadowElevation_5,
              ]}
            />
            <PrimaryText size_16 isSemiBold>
              Fatal
            </PrimaryText>
          </View>
          <View style={styles.radioCard}>
            <View
              style={[
                styles.radio,
                {backgroundColor: criticalColor},
                commonStyles.shadowElevation_5,
              ]}
            />
            <PrimaryText size_16 isSemiBold>
              Critical
            </PrimaryText>
          </View>
          <View style={styles.radioCard}>
            <View
              style={[
                styles.radio,
                {
                  backgroundColor: majorColor,
                },
                commonStyles.shadowElevation_5,
              ]}
            />
            <PrimaryText size_16 isSemiBold>
              Major
            </PrimaryText>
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
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              paddingTop: 40,
            }}>
            <ActivityIndicator color={colors.pri} size={32} />
            <PrimaryText isSemiBold paddingTop={16}>
              Loading data, please wait a moment...
            </PrimaryText>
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
    backgroundColor: colors.white,
  },
  videoCard: {
    width: '100%',
  },
  card: {
    marginTop: 8,
    // paddingVertical: 4,
    // paddingHorizontal: 8,
    borderRadius: 4,
    backgroundColor: colors.white,
    minHeight: 44,
  },
  input: {
    height: 44,
    borderWidth: 1.2,
    borderRadius: 4,
    paddingLeft: 8,
    marginTop: 12,
    marginBottom: 16,
    color: colors.black,
  },
  pdf: {
    marginTop: 12,

    width: 140,
    padding: 8,
    borderRadius: 4,
    backgroundColor: colors.btn,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radio: {
    height: 16,
    width: 16,
    borderRadius: 4,

    marginRight: 12,
  },
  radioCard: {
    flexDirection: 'row',

    alignItems: 'center',
    marginTop: 12,
  },
  container: {
    paddingTop: 12,
    borderBottomWidth: 1.6,
    paddingBottom: 16,
    borderColor: colors.grayDark,
  },
  rowContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    borderBottomWidth: 1.6,
    paddingBottom: 10,
    borderColor: colors.grayDark,
    paddingTop: 12,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
  },
  stageButton: {
    backgroundColor: '#DBF3FE',
    padding: 4,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  subStageButton: {
    backgroundColor: '#EAE5FC',
    padding: 4,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  categoryButton: {
    backgroundColor: '#E0FFDB',
    padding: 4,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
});
