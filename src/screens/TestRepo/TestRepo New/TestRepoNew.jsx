import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Image,
  Modal,
  FlatList,
} from 'react-native';
import * as UIHelper from '../../../utils/uiHelper.utils';

import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import GlobalStyle, {neoFontFamily} from '../../../constants/GlobalStyle';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import PrimaryInput from '../../../components/UI/PrimaryInput';
import useTestRepoNew from './useTestRepoNew';
import PrimaryText from '../../../components/UI/PrimaryText';
import PrimaryRadioList from '../../../components/UI/PrimaryRadioList';
import PrimaryRadio from '../../../components/UI/PrimaryRadio';
import MultipleImageModel from '../../../components/UI/MultipleImageModel';
import * as dateTimeUtils from '../../../utils/datetime.utils';
import * as StringUtils from '../../../utils/string.utils';
import TestResult_Item from '../../../components/TestRepo/TestResult_Item';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import {colors, commonStyles} from '../../../utils/theme';
import {useRef, useState} from 'react';

export default function TestRepoNew({route, navigation}) {
  const [
    handleRadio,
    formValues,
    onItemSelected,
    onTextChanged,
    onNextPress,
    cameraModal,
    setCameraModal,
    onImageSelected,
    materialComboData,
    handleAttachment,
    handleAddMore,
    handleRemove,
    projectComboData,
    isDataLoading,
    unitModal,
    setUnitModal,
    contractorComboData,
  ] = useTestRepoNew(route, navigation);

  if (isDataLoading) {
    return (
      <View>
        <Header title={'Test Repository'} />
        <View style={styles.loader}>
          <ActivityIndicator size={32} color={colors.pri} />
          <PrimaryText isCenter paddingTop={16} isSemiBold>
            Just a moment! Your data is on its way. 😊
          </PrimaryText>
        </View>
      </View>
    );
  }
  const units = ['Boxes', 'Sq.m', 'Kg', 'Litres', 'Numbers', 'MT', 'Bags'];
  return (
    <SafeView style={styles.root}>
      <Header title={'Test Repository'} />
      <ScrollView style={styles.container}>
        <View style={styles.userContainer}>
          <PrimaryText isColor={GlobalStyle.Colors.Teal} isBold>
            User Details :
          </PrimaryText>
          <PrimaryText isSemiBold paddingTop={8}>
            {' '}
            Name : {formValues.AddedBy.value.Name}{' '}
          </PrimaryText>
          <PrimaryText isSemiBold>
            {' '}
            Date {'  '}: {dateTimeUtils.ConvertToUserFormat(formValues?.Date)}{' '}
          </PrimaryText>
          <PrimaryText isSemiBold>
            {' '}
            Time {'  '}: {dateTimeUtils.formatTime(formValues?.Time)}{' '}
          </PrimaryText>
        </View>

        <PrimaryDropdown
          label="Project"
          data={projectComboData}
          noDataFoundText="Select Valid Project"
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Project.value,
          )}
          invalid={!formValues.Project.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Project')}
          onClearHandler={onItemSelected.bind(this, 'Project')}
          selectedText={formValues?.Material?.value?.Name}
          mandatory={true}
        />
        <PrimaryDropdown
          label="Material"
          data={materialComboData}
          noDataFoundText="Select Valid Project"
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Material.value,
          )}
          invalid={!formValues.Material.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Material')}
          onClearHandler={onItemSelected.bind(this, 'Material')}
          selectedText={formValues?.Material?.value?.Name}
          mandatory={true}
        />
        <PrimaryInput
          label="Supplier Name"
          customStyle={styles.inputStyles}
          invalid={!formValues?.SupplierName?.isValid}
          textInputConfig={{
            placeholder: 'Enter Supplier Name',
            autoCapitalize: 'sentences',
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'SupplierName'),
            value: formValues?.SupplierName?.value,
          }}
        />

        <PrimaryInput
          label="Brand Name"
          customStyle={styles.inputStyles}
          invalid={!formValues.Brand.isValid}
          textInputConfig={{
            placeholder: 'Enter Brand Name',
            autoCapitalize: 'sentences',
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'Brand'),
            value: formValues.Brand.value,
          }}
        />

        <PrimaryDropdown
          label="Brand Approved"
          data={[
            {id: 0, title: 'Yes'},
            {id: 1, title: 'No'},
            {id: 2, title: 'Na'},
          ]}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.BrandApproved.value,
          )}
          invalid={!formValues.BrandApproved.isValid}
          onSelectHandler={onItemSelected.bind(this, 'BrandApproved')}
          onClearHandler={onItemSelected.bind(this, 'BrandApproved')}
          selectedText={formValues?.BrandApproved?.value?.Name}
        />
        <PrimaryInput
          label="Class of Material"
          customStyle={styles.inputStyles}
          invalid={!formValues?.MaterialClass?.isValid}
          textInputConfig={{
            placeholder: 'Enter Material Class',
            autoCapitalize: 'sentences',
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'MaterialClass'),
            value: formValues?.MaterialClass?.value,
          }}
        />
        <PrimaryInput
          label="Grade"
          customStyle={styles.inputStyles}
          invalid={!formValues?.Grade?.isValid}
          textInputConfig={{
            placeholder: 'Enter Grade',
            autoCapitalize: 'sentences',
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'Grade'),
            value: formValues?.Grade?.value,
          }}
        />
        <PrimaryInput
          label="Quantity"
          customStyle={[styles.inputStyles, {flex: 1}]}
          invalid={!formValues?.Quantity?.isValid}
          textInputConfig={{
            placeholder: 'Enter Quantity',
            autoCapitalize: 'sentences',
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'decimal-pad',
            onChangeText: text => {
              const numericValue = text.replace(/[^0-9]/g, '');

              onTextChanged('Quantity', numericValue);
            },
            value: formValues?.Quantity?.value,
          }}
        />
        <PrimaryDropdown
          label="Select Unit"
          data={[
            {id: 0, title: 'Boxes'},
            {id: 1, title: 'Sq.m'},
            {id: 2, title: 'Kg'},
            {id: 3, title: 'Litres'},
            {id: 4, title: 'Numbers'},
            {id: 5, title: 'MT'},
            {id: 6, title: 'Bags'},
          ]}
          noDataFoundText="Select Valid Unit"
          selectedItem={UIHelper.convertToDropdownValue(formValues.Unit.value)}
          invalid={!formValues.Unit.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Unit')}
          onClearHandler={onItemSelected.bind(this, 'Unit')}
          selectedText={formValues?.Unit?.value?.Name}
        />

        <PrimaryDropdown
          label="Test Type"
          data={[
            {id: 0, title: 'MTC'},
            {id: 1, title: '3rd party test'},
          ]}
          noDataFoundText="Select Valid Project"
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.TestType.value,
          )}
          invalid={!formValues.TestType.isValid}
          onSelectHandler={onItemSelected.bind(this, 'TestType')}
          onClearHandler={onItemSelected.bind(this, 'TestType')}
          selectedText={formValues?.TestType?.value?.Name}
        />
        <View style={styles.addBtn}>
          <PrimaryText isSemiBold isColor={GlobalStyle.Colors.Teal}>
            Test results :{' '}
          </PrimaryText>

          <TouchableOpacity
            onPress={handleAddMore}
            style={{borderWidth: 1, borderRadius: 8, padding: 4}}>
            <PrimaryText
              isSizeExtraSmall
              paddingRight={4}
              paddingLeft={4}
              isSemiBold>
              Save
            </PrimaryText>
          </TouchableOpacity>
        </View>

        <View style={styles.tabel}>
          <View style={styles.card}>
            <View style={styles.labelCard}>
              <PrimaryText
                isSemiBold
                isColor={
                  formValues.TestName.isValid
                    ? GlobalStyle.Colors.Blue
                    : GlobalStyle.Colors.Error
                }>
                Name{' '}
              </PrimaryText>
            </View>
            <View style={styles.inputStyles}>
              <TextInput
                placeholder="name"
                style={{color: colors.black}}
                placeholderTextColor={colors.textGrey}
                onChangeText={onTextChanged.bind(this, 'TestName')}
                value={formValues.TestName.value}
              />
            </View>
          </View>
          <View style={styles.card}>
            <View style={styles.labelCard}>
              <PrimaryText isSemiBold isColor={GlobalStyle.Colors.Blue}>
                Value{' '}
              </PrimaryText>
            </View>
            <View style={styles.inputStyles}>
              <TextInput
                placeholder="value"
                style={{color: colors.black}}
                placeholderTextColor={colors.textGrey}
                onChangeText={onTextChanged.bind(this, 'TestValue')}
                value={formValues.TestValue.value}
              />
            </View>
          </View>
          <View style={styles.card}>
            <View style={styles.labelCard}>
              <PrimaryText isSemiBold isColor={GlobalStyle.Colors.Blue}>
                Result{' '}
              </PrimaryText>
            </View>
            <View style={styles.inputStyles}>
              <PrimaryRadio
                isTrue={formValues.TestResult.value}
                handleRadio={handleRadio}
              />
            </View>
          </View>

          {formValues.TestResult.value !== 'pass' && (
            <View style={styles.card}>
              <View style={styles.labelCard}>
                <PrimaryText
                  isSemiBold
                  isColor={
                    formValues.TestName.isValid
                      ? GlobalStyle.Colors.Blue
                      : GlobalStyle.Colors.Error
                  }>
                  Remark{'  '}
                </PrimaryText>
              </View>
              <View style={styles.inputStyles}>
                <TextInput
                  placeholder="Remark"
                  style={{color: colors.black}}
                  placeholderTextColor={colors.textGrey}
                  onChangeText={onTextChanged.bind(this, 'TestRemark')}
                  value={formValues.TestRemark.value}
                />
              </View>
            </View>
          )}
        </View>
        <View>
          {formValues.TestChild.map((item, index) => (
            <TestResult_Item
              key={index}
              itemData={item}
              handleRemove={() => handleRemove(index)}
              index={index}
            />
          ))}
        </View>

        <PrimaryDropdown
          label="Procurement By"
          data={[
            {id: 0, title: 'GPL'},
            {id: 1, title: 'Contractor'},
          ]}
          noDataFoundText="Select Valid Project"
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Procurment.value,
          )}
          invalid={!formValues.Procurment.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Procurment')}
          onClearHandler={onItemSelected.bind(this, 'Procurment')}
          selectedText={formValues?.Procurment?.value?.Name}
        />

        {formValues.Procurment.value.Name == 'Contractor' && (
          <PrimaryDropdown
            label="Contractor"
            data={contractorComboData}
            noDataFoundText="Select Valid Unit"
            selectedItem={UIHelper.convertToDropdownValue(
              formValues.Contractor.value,
            )}
            invalid={!formValues.Contractor.isValid}
            onSelectHandler={onItemSelected.bind(this, 'Contractor')}
            onClearHandler={onItemSelected.bind(this, 'Contractor')}
            selectedText={formValues?.Contractor?.value?.Name}
          />
        )}

        <PrimaryInput
          label="Work order / PO Number:"
          customStyle={styles.inputStyles}
          invalid={!formValues.WorkOrder.isValid}
          textInputConfig={{
            placeholder: 'Enter Work/PO number',
            autoCapitalize: 'sentences',
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'WorkOrder'),
            value: formValues.WorkOrder.value,
          }}
        />
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[styles.btn, commonStyles.shadowElevation_5]}
            onPress={handleAttachment}>
            <Image
              source={require('../../../assets/images/pdf.png')}
              style={styles.img}
            />
            <PrimaryText size_10 paddingTop={4}>
              {formValues.Attachment ? 'added*' : 'not-added'}
            </PrimaryText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, commonStyles.shadowElevation_5]}
            onPress={() => setCameraModal(true)}>
            <Image
              source={require('../../../assets/images/multImg.png')}
              style={styles.img}
            />
            <PrimaryText size_10 paddingTop={4}>
              {formValues.ImagePath1 ||
              formValues.ImagePath2 ||
              formValues.ImagePath3
                ? 'added*'
                : 'not-added'}
            </PrimaryText>
          </TouchableOpacity>
        </View>

        <PrimaryButton
          title="Save"
          buttonStyles={styles.button}
          textStyles={{
            color: GlobalStyle.Colors.Secondary,
            fontFamily: neoFontFamily.semibold,
            size: 12,
          }}
          onPress={onNextPress}
        />
      </ScrollView>
      <MultipleImageModel
        isVisible={cameraModal}
        //
        onClosePressed={() => {
          setCameraModal(false);
        }}
        defaultImages={[
          formValues.ImagePath1,
          formValues.ImagePath2,
          formValues.ImagePath3,
        ]}
        onImageSelected={onImageSelected}
        gallaryShow={true}
      />
    </SafeView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingVertical: 20,
    paddingBottom: 40,
    backgroundColor: GlobalStyle.Colors.Bg,
  },
  container: {
    paddingHorizontal: 20,
  },
  dropdown: {
    backgroundColor: '#fff',
    width: 120,
    borderRadius: 8,
    alignSelf: 'flex-end',
    height: 80,
  },
  option: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
  },
  button: {
    backgroundColor: colors.btn,
    marginTop: 10,
    borderRadius: 4,
    width: '52%',
    alignSelf: 'center',
    marginBottom: 20,
    padding: 4,
  },
  loader: {
    marginTop: 48,
    alignContent: 'center',
    justifyContent: 'center',
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 20,
  },
  tabel: {
    borderWidth: 1.6,
    // height: 200,
    width: '100%',
    borderRadius: 8,
    marginTop: 8,
    padding: 8,
    paddingVertical: 12,
    borderColor: GlobalStyle.Colors.Blue,
    marginBottom: 8,
  },
  card: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    paddingBottom: 4,
    marginTop: 4,
    alignItems: 'center',
  },
  labelCard: {
    width: 60,
    borderRightWidth: 1,
  },
  inputStyles: {
    justifyContent: 'center',
    paddingLeft: 8,
    width: '70%',
    height: 40,
  },
  userContainer: {
    paddingTop: 8,
    paddingBottom: 12,
  },
  btn: {
    padding: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
    marginRight: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  text: {
    justifyContent: 'center',
    alignSelf: 'center',
    fontSize: 10,
    color: colors.grayDark,
  },

  addBtn: {
    flexDirection: 'row',
    paddingTop: 12,
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  img: {
    height: 48,
    width: 48,
    objectFit: 'contain',
  },
  bottomContainer: {
    flexDirection: 'row',
    width: '72%',
    alignSelf: 'center',

    justifyContent: 'space-around',
    marginVertical: 14,
  },
  textInputStyle: {
    color: colors.black,

    flex: 1,
    borderRadius: 8,
    width: '100%',
    backgroundColor: colors.white,
    height: 48,
    paddingLeft: 12,
    placeholderTextColor: colors.gray,
    fontFamily: neoFontFamily.semibold,
  },
  btns: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
    backgroundColor: colors.white,
    paddingHorizontal: 8,
    borderRadius: 8,
    width: 80,
  },
});
