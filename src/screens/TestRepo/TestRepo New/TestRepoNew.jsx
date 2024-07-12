import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import * as UIHelper from "../../../utils/uiHelper.utils";

import PrimaryDropdown from "../../../components/UI/PrimaryDropdown";
import GlobalStyle, { neoFontFamily } from "../../../constants/GlobalStyle";
import PrimaryButton from "../../../components/UI/PrimaryButton";
import PrimaryInput from "../../../components/UI/PrimaryInput";
import useTestRepoNew from "./useTestRepoNew";
import PrimaryText from "../../../components/UI/PrimaryText";
import PrimaryRadioList from "../../../components/UI/PrimaryRadioList";
import PrimaryRadio from "../../../components/UI/PrimaryRadio";
import MultipleImageModel from "../../../components/UI/MultipleImageModel";
import * as dateTimeUtils from "../../../utils/datetime.utils";
import * as StringUtils from "../../../utils/string.utils";
import TestResult_Item from "../../../components/TestRepo/TestResult_Item";
import SafeView from "../../../components/UI/SafeView";
import Header from "../../../components/UI/Header";
import { colors } from "../../../utils/theme";

export default function TestRepoNew({ route, navigation }) {
  const [
    isTrue,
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
    handleGallary,
    handleCamera,
    handleAddMore,
    handleRemove,
    projectComboData,
    isDataLoading,
    error,

  
    phaseComboData,
    towerComboData,
    floorComboData,
    flatComboData,
    masterLocationComboData,
    contractorComboData,
    activityComboData,
 
    freezeControls,
  ] = useTestRepoNew(route, navigation);

  if (isDataLoading) {
    if (isDataLoading) {
      return (
        <View style={styles.loader}>
          <ActivityIndicator size={80} color={GlobalStyle.Colors.Accent} />
          <Text style={styles.loaderText}>Loading Data...</Text>
        </View>
      );
    }
  }



  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={{ ...styles.loaderText, color: GlobalStyle.Colors.Error }}>
          Error : {error.toString()}
        </Text>
      </View>
    );
  }

  return (
    <SafeView style={styles.root}>
      <Header title={'Test Repository'}/>
      <ScrollView style={styles.container}>
        <View style={styles.userContainer}>
          <PrimaryText isColor={GlobalStyle.Colors.Teal} isBold>
            User Details :
          </PrimaryText>
          <PrimaryText isSemiBold paddingTop={8}>
            {" "}
            Name : {formValues.AddedBy.value.Name}{" "}
          </PrimaryText>
          <PrimaryText isSemiBold>
            {" "}
            Date {"  "}: {dateTimeUtils.ConvertToUserFormat(formValues?.Date)}{" "}
          </PrimaryText>
          <PrimaryText isSemiBold>
            {" "}
            Time {"  "}: {dateTimeUtils.formatTime(formValues?.Time)}{" "}
          </PrimaryText>
        </View>
        <PrimaryDropdown
          label="Project"
          data={projectComboData} 
          noDataFoundText="Select Valid Project"
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Project.value
          )}
          invalid={!formValues.Project.isValid}
          onSelectHandler={onItemSelected.bind(this, "Project")}
          onClearHandler={onItemSelected.bind(this, "Project")}
          selectedText={formValues?.Material?.value?.Name} 
          mandatory={true}
        />
        <PrimaryDropdown
          label="Material"
          data={materialComboData} 
          noDataFoundText="Select Valid Project"
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Material.value
          )}
          invalid={!formValues.Material.isValid}
          onSelectHandler={onItemSelected.bind(this, "Material")}
          onClearHandler={onItemSelected.bind(this, "Material")}
          selectedText={formValues?.Material?.value?.Name}
          mandatory={true}
        />
         <PrimaryInput
          label="Supplier Name"
          customStyle={styles.inputStyles}
          invalid={!formValues?.SupplierName?.isValid}
          textInputConfig={{
            placeholder: "Enter Supplier Name",
            autoCapitalize: "sentences",
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: "default",
            onChangeText: onTextChanged.bind(this, "SupplierName"),
            value: formValues?.SupplierName?.value,
          }}
        />
      
        <PrimaryInput
          label="Brand Name"
          customStyle={styles.inputStyles}
          invalid={!formValues.Brand.isValid}
          textInputConfig={{
            placeholder: "Enter Brand Name",
            autoCapitalize: "sentences",
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: "default",
            onChangeText: onTextChanged.bind(this, "Brand"),
            value: formValues.Brand.value,
          }}
        />

        <PrimaryDropdown
          label="Brand Approved"
          data={[
            { id: 0, title: "Yes" },
            { id: 1, title: "No" },
            { id: 2, title: "Na" },
          ]}
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.BrandApproved.value
          )}
          invalid={!formValues.BrandApproved.isValid}
          onSelectHandler={onItemSelected.bind(this, "BrandApproved")}
          onClearHandler={onItemSelected.bind(this, "BrandApproved")}
          selectedText={formValues?.BrandApproved?.value?.Name}
        />
          <PrimaryInput
          label="Class of Material"
          customStyle={styles.inputStyles}
          invalid={!formValues?.MaterialClass?.isValid}
          textInputConfig={{
            placeholder: "Enter Material Class",
            autoCapitalize: "sentences",
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: "default",
            onChangeText: onTextChanged.bind(this, "MaterialClass"),
            value: formValues?.MaterialClass?.value,
          }}
        />
          <PrimaryInput
          label="Grade"
          customStyle={styles.inputStyles}
          invalid={!formValues?.Grade?.isValid}
          textInputConfig={{
            placeholder: "Enter Grade",
            autoCapitalize: "sentences",
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: "default",
            onChangeText: onTextChanged.bind(this, "Grade"),
            value: formValues?.Grade?.value,
          }}
        />
         <PrimaryInput
          label="Quantity"
          customStyle={styles.inputStyles}
          invalid={!formValues?.Quantity?.isValid}
          textInputConfig={{
            placeholder: "Enter Quantity",
            autoCapitalize: "sentences",
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: "default",
            onChangeText: onTextChanged.bind(this, "Quantity"),
            value: formValues?.Quantity?.value,
          }}
        />
        <PrimaryDropdown
          label="Test Type"
          data={[
            { id: 0, title: "MTC" },
            { id: 1, title: "3rd party test" },
          ]}
          noDataFoundText="Select Valid Project"
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.TestType.value
          )}
          invalid={!formValues.TestType.isValid}
          onSelectHandler={onItemSelected.bind(this, "TestType")}
          onClearHandler={onItemSelected.bind(this, "TestType")}
          selectedText={formValues?.TestType?.value?.Name}
        />
        <View style={styles.addBtn}>
          <PrimaryText isSemiBold isColor={GlobalStyle.Colors.Teal}>
            Test results :{" "}
          </PrimaryText>

          <TouchableOpacity
            onPress={handleAddMore}
            style={{ borderWidth: 1, borderRadius: 8, padding: 4 }}
          >
            <PrimaryText
              isSizeExtraSmall
              paddingRight={4}
              paddingLeft={4}
              isSemiBold
            >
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
                }
              >
                Name{" "}
              </PrimaryText>
            </View>
            <View style={styles.inputStyles}>
              <TextInput
                placeholder="name"
                style={{color:colors.black}}
                placeholderTextColor={colors.textGrey}
                onChangeText={onTextChanged.bind(this, "TestName")}
                value={formValues.TestName.value}
              />
            </View>
          </View>
          <View style={styles.card}>
            <View style={styles.labelCard}>
              <PrimaryText isSemiBold isColor={GlobalStyle.Colors.Blue}>
                Value{" "}
              </PrimaryText>
            </View>
            <View style={styles.inputStyles}>
              <TextInput
                placeholder="value"
                style={{color:colors.black}}
                placeholderTextColor={colors.textGrey}
                onChangeText={onTextChanged.bind(this, "TestValue")}
                value={formValues.TestValue.value}
              />
            </View>
          </View>
          <View style={styles.card}>
            <View style={styles.labelCard}>
              <PrimaryText isSemiBold isColor={GlobalStyle.Colors.Blue}>
                Result{" "}
              </PrimaryText>
            </View>
            <View style={styles.inputStyles}>
              <PrimaryRadio
                isTrue={formValues.TestResult.value}
                handleRadio={handleRadio}
              />
            </View>
          </View>

          {formValues.TestResult.value !== "pass" && (
            <View style={styles.card}>
              <View style={styles.labelCard}>
                <PrimaryText
                  isSemiBold
                  isColor={
                    formValues.TestName.isValid
                      ? GlobalStyle.Colors.Blue
                      : GlobalStyle.Colors.Error
                  }
                >
                  Remark{"  "}
                </PrimaryText>
              </View>
              <View style={styles.inputStyles}>
                <TextInput
                  placeholder="Remark"
                  style={{color:colors.black}}
                  placeholderTextColor={colors.textGrey}
                  onChangeText={onTextChanged.bind(this, "TestRemark")}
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
            { id: 0, title: "GPL" },
            { id: 1, title: "Contractor" },
          ]}
          noDataFoundText="Select Valid Project"
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Procurment.value
          )}
          invalid={!formValues.Procurment.isValid}
          onSelectHandler={onItemSelected.bind(this, "Procurment")}
          onClearHandler={onItemSelected.bind(this, "Procurment")}
          selectedText={formValues?.Procurment?.value?.Name}
        />

        {formValues.Procurment.value.Name == "Contractor" && (
          <PrimaryInput
            label="Contractor Name"
            disabled={freezeControls}
            customStyle={styles.inputStyles}
            invalid={!formValues.Contractor.isValid}
            textInputConfig={{
              placeholder: "Enter Contractor Name",
              autoCapitalize: "sentences",
              //autoComplete: 'email',
              autoCorrect: true,
              keyboardType: "default",
              onChangeText: onTextChanged.bind(this, "Contractor"),
              value: formValues.Contractor.value,
            }}
          />
        )}

        <PrimaryInput
          label="Work order / PO Number:"
          disabled={freezeControls}
          customStyle={styles.inputStyles}
          invalid={!formValues.WorkOrder.isValid}
          textInputConfig={{
            placeholder: "Enter Work/PO number",
            autoCapitalize: "sentences",
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: "default",
            onChangeText: onTextChanged.bind(this, "WorkOrder"),
            value: formValues.WorkOrder.value,
          }}
        />
        <View>
          <View style={styles.bottomCard}>
            <TouchableOpacity style={styles.btn} onPress={handleAttachment}>
              <PrimaryText isWhite isSemiBold>
                Attachment{" "}
              </PrimaryText>
            </TouchableOpacity>

            <PrimaryText
              isSemiBold
              paddingLeft={12}
              style={styles.text}
              isColor={
                formValues.Attachment
                  ? GlobalStyle.Colors.Pink
                  : GlobalStyle.Colors.black
              }
            >
              {formValues.Attachment
                ? ":  " + StringUtils.extractFileName(formValues.Attachment)
                : " :  Not Added"}
            </PrimaryText>
          </View>
          <View style={styles.bottomCard}>
            <TouchableOpacity style={styles.btn} onPress={handleGallary}>
              <PrimaryText isWhite isSemiBold>
                Gallery{" "}
              </PrimaryText>
            </TouchableOpacity>

            <PrimaryText isSemiBold paddingLeft={12} style={styles.text}>
              {formValues.MultipleImage.length > 0
                ? ` :  Added`
                : " :  Not Added"}
            </PrimaryText>
          </View>
          <View style={styles.bottomCard}>
            <TouchableOpacity style={styles.btn} onPress={handleCamera}>
              <PrimaryText isWhite isSemiBold>
                Camera{" "}
              </PrimaryText>
            </TouchableOpacity>

            <PrimaryText isSemiBold paddingLeft={12} style={styles.text}>
            {formValues.Camera
                ? ":  " + StringUtils.extractFileName(formValues.Camera)
                : " :  Not Added"}
            </PrimaryText>
          </View>
        </View>

        <MultipleImageModel
          isVisible={cameraModal}
          //disabled={freezeControls}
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

        <PrimaryButton
          title="Save"
          buttonStyles={styles.button}
          textStyles={{
            color: GlobalStyle.Colors.Secondary,
            fontFamily: neoFontFamily.semibold,
          }}
          onPress={onNextPress}
        />
      </ScrollView>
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
  button: {
    backgroundColor: GlobalStyle.Colors.Teal,
    marginTop: 10,
    borderRadius: 8,
    width: "45%",
    alignSelf: "center",
    marginBottom:20
  },
  loader: {
    flex: 1,
    alignContent: "center",
    justifyContent: "center",
  },
  loaderText: {
    alignContent: "center",
    textAlign: "center",
    fontFamily: "open-sans",
    fontSize: 20,
    marginTop: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    padding: 20,
  },
  tabel: {
    borderWidth: 1.6,
    // height: 200,
    width: "100%",
    borderRadius: 8,
    marginTop: 8,
    padding: 8,
    paddingVertical: 12,
    borderColor: GlobalStyle.Colors.Blue,
    marginBottom: 8,
  },
  card: {
    flexDirection: "row",
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    paddingBottom: 4,
    marginTop: 4,
    alignItems: "center",
  },
  labelCard: {
    width: 60,
    borderRightWidth: 1,
  },
  inputStyles: {
    justifyContent: "center",
    paddingLeft: 8,
    width: "70%",
   height:40
  },
  userContainer: {
    paddingTop: 8,
    paddingBottom: 12,
  },
  btn: {
    backgroundColor: GlobalStyle.Colors.Teal,
    padding: 8,
    borderRadius: 8,
    marginRight: 6,
    justifyContent: "center",
    alignItems: "center",
    width: 120,
  },
  text: {
    justifyContent: "center",
    alignSelf: "center",
  },
  bottomCard: {
    paddingTop: 12,
    flexDirection: "row",
  },
  addBtn: {
    flexDirection: "row",
    paddingTop: 12,
    justifyContent: "space-between",
    paddingHorizontal: 8,
    alignItems: "center",
  },
});
