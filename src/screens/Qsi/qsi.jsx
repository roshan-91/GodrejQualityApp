import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  View,
  ImageBackground,
} from 'react-native';
import React from 'react';
import SafeView from '../../components/UI/SafeView';
import PrimaryText from '../../components/UI/PrimaryText';
import Header from '../../components/UI/Header';
import {colors, commonStyles, customFont} from '../../utils/theme';
import {Dropdown} from 'react-native-element-dropdown';
import {useQsi} from './useQsi';
import PrimaryButton from '../../components/UI/PrimaryButton';
import {size} from '../../constants/GlobalStyle';
import * as QSIHelper from './qsi_helper';

const Qsi = () => {
  const [
    isDataLoading,
    yearsData,
    monthData,
    projectComboData,
    year,
    setYear,
    month,
    setMonth,
    project,
    setProject,
    handleSubmit,
    data,
  ] = useQsi();
  const lightColors = [
    '#F0FAFF',
    '#F2FFE6',
    '#EFFFFA',
    '#F8F9FC',
    '#FFEBE8',
    '#FFF7D6',
    '#E3F2FD',
  ];

  //QSI
  // input >4.5 (G), 3.5 4.5(A), <3.5(R)

  const renderItems = item => (
    <View style={styles.item}>
      <PrimaryText isSemiBold isColor={colors.pri}>
        {item.label}
      </PrimaryText>
    </View>
  );

  // Reusable Dropdown Component
  const renderDropdown = (data, value, setValue, placeholder) => (
    <Dropdown
      style={styles.dropdown}
      placeholderStyle={styles.placeholderStyle}
      selectedTextStyle={styles.selectedTextStyle}
      inputSearchStyle={styles.inputSearchStyle}
      iconStyle={styles.iconStyle}
      data={data}
      maxHeight={300}
      labelField="label"
      valueField="value"
      placeholder={placeholder}
      searchPlaceholder="Search..."
      value={value}
      onChange={item => setValue(item.value)}
      renderItem={renderItems}
    />
  );

  let mainContent = (
    <View style={[styles.container, commonStyles.shadowElevation_5]}>
      <View style={styles.row}>
        <PrimaryText isSemiBold>{data[0]?.regionname}</PrimaryText>
        <PrimaryText isSemiBold>{data[0]?.projectName}</PrimaryText>
      </View>
      <PrimaryText isSemiBold isCenter>
        {data[0]?.projectStageName}
      </PrimaryText>

      <ImageBackground
        source={require('../../assets/images/goal.png')}
        style={{
          height: 240,
          width: '100%',
          alignSelf: 'center',
          objectFit: 'cover',
          justifyContent: 'space-between',
          marginTop: 12,
        }}>
        <View
          style={[
            styles.card,
            {backgroundColor: QSIHelper.getInputStatus(data[0]?.qsiOverAll)},
            commonStyles.shadowElevation_5,
          ]}>
          <PrimaryText
            isSemiBold
            isColor={QSIHelper.getInputStatus(data[0]?.qsiOverAll, true)}>
            Over All
          </PrimaryText>
          <PrimaryText
            isSemiBold
            isColor={QSIHelper.getInputStatus(data[0]?.qsiOverAll, true)}>
            {data[0]?.qsiOverAll}
          </PrimaryText>
        </View>
        <View style={{flexDirection: 'row'}}>
          <View
            style={[
              styles.card,
              {backgroundColor: QSIHelper.getInputStatus(data[0]?.qsiInput)},
              commonStyles.shadowElevation_5,
            ]}>
            <PrimaryText
              isSemiBold
              isColor={QSIHelper.getInputStatus(data[0]?.qsiInput, true)}>
              Input
            </PrimaryText>
            <PrimaryText
              isSemiBold
              isColor={QSIHelper.getInputStatus(data[0]?.qsiInput, true)}>
              {data[0]?.qsiInput}
            </PrimaryText>
          </View>

          <View
            style={[
              styles.card,
              {
                backgroundColor: QSIHelper.getOutputStatus(data[0]?.qsiOutput),
                marginLeft: 16,
              },
              commonStyles.shadowElevation_5,
            ]}>
            <PrimaryText
              isSemiBold
              isColor={QSIHelper.getOutputStatus(data[0]?.qsiOutput, true)}>
              Output
            </PrimaryText>
            <PrimaryText
              isSemiBold
              isColor={QSIHelper.getOutputStatus(data[0]?.qsiOutput, true)}>
              {data[0]?.qsiOutput}
            </PrimaryText>
          </View>
        </View>
      </ImageBackground>

      <View
        style={{
          borderWidth: 0.4,
          borderColor: colors.gray,
          marginVertical: 20,
        }}
      />
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: 8,
          justifyContent: 'space-between',
        }}>
        {data[0]?.lstQSIThreshhold?.map((item, index, array) => (
          <View
            key={index}
            style={[
              {
                borderRadius: 4,
                borderColor: colors.gray,
                padding: 4,
                width:
                  index === array.length - 1 && array.length % 2 !== 0
                    ? '100%'
                    : 100, // Full width for last item if odd count
                backgroundColor: lightColors[index % lightColors.length],
                justifyContent: 'center',
                alignItems: 'center',
              },
              commonStyles.shadowElevation_5,
            ]}>
            <PrimaryText size_10 isSemiBold>
              {item.moPs.replace(/\r?\n/g, '')}
            </PrimaryText>
            <PrimaryText isSemiBold isColor={colors.pri}>
              {item.ratingStars}
            </PrimaryText>
          </View>
        ))}
      </View>
    </View>
  );

  if (data.length == 0) {
    mainContent = (
      <View>
        <PrimaryText isSemiBold paddingTop={20} isCenter isColor={colors.pri}>
          No records available at the moment. Please try again later or adjust
          your selection.
        </PrimaryText>
      </View>
    );
  }

  return (
    <SafeView styles={styles.root}>
      <Header title="QSI" />
      <ScrollView>
        <View style={styles.main}>
          <PrimaryText isSemiBold paddingTop={8}>
            Discover insights and take your project to the next level.
          </PrimaryText>
          <View style={{paddingTop: 12}} />

          <View style={styles.row}>
            {renderDropdown(yearsData, year, setYear, 'Year *')}
            <View style={styles.separator} />
            {renderDropdown(monthData, month, setMonth, 'Month *')}
          </View>
          <View style={{paddingTop: 12}} />

          {renderDropdown(projectComboData, project, setProject, 'Project *')}
          <PrimaryButton
            title="Submit"
            buttonStyles={{
              padding: 4,
              width: 120,
              alignSelf: 'flex-end',
              marginTop: 12,
            }}
            textStyles={{fontSize: size.size_14}}
            onPress={handleSubmit}
          />
          {isDataLoading ? (
            <View style={{paddingTop: 28}}>
              <ActivityIndicator color={colors.pri} size={22} />
              <PrimaryText isCenter isSemiBold paddingTop={4}>
                Data is loading..
              </PrimaryText>
            </View>
          ) : (
            mainContent
          )}
        </View>
      </ScrollView>
    </SafeView>
  );
};

export default Qsi;

const styles = StyleSheet.create({
  root: {flex: 1},
  main: {margin: 16},
  row: {flex: 1, flexDirection: 'row', marginTop: 12},
  separator: {marginHorizontal: 12},
  dropdown: {
    flex: 1,

    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  item: {
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
  },
  placeholderStyle: {fontSize: 14, color: colors.black},
  selectedTextStyle: {fontSize: 14, color: colors.black},
  iconStyle: {width: 20, height: 20},
  inputSearchStyle: {height: 40, fontSize: 14, color: colors.black},
  container: {
    flex: 1,
    backgroundColor: colors.white,
    marginVertical: 12,
    borderRadius: 4,
    padding: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    borderRadius: 4,
    borderColor: colors.gray,
    padding: 8,
    width: 100,
    backgroundColor: '#EAF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  bottomCard: {
    backgroundColor: QSIHelper.qsiColrs.good.bg,
    borderRadius: 4,
    padding: 2,
    width: 72,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
});
