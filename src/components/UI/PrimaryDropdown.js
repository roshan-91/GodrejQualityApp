import React, { useState, useRef } from "react";
import { View, StyleSheet, Text } from "react-native";
import  Ionicons  from "react-native-vector-icons/Ionicons";

import SelectDropdown from "./../UI/Dropdown/SelectDropdown";
import InputContainer from "./InputContainer";
import GlobalStyle, { neoFontFamily, size } from "./../../constants/GlobalStyle";
import { colors, commonStyles, platformIos } from "../../utils/theme";


export default function PrimaryDropdown({
  label,
  invalid,
  data,
  selectedItem,
  onSelectHandler,
  onClearHandler,
  disabled = false,
  noDataFoundText,
  selectedText,
 
 
}) {

  const dropdownRef = useRef({});

  const onSelect = (selectedItem, index) => {
   

    onSelectHandler(selectedItem, index);
  };

  const onClear = () => {
    if (disabled === true) {
      return;
    }
    dropdownRef.current.reset();
    onClearHandler(null, null);
  };

  return (
    <InputContainer
      label={label}
      invalid={invalid}
      customStyle={{ ...styles.inputStyles }}
    >
      <View style={styles.container}>
        <SelectDropdown
          data={data}
          noDataFoundText={noDataFoundText}
          ref={dropdownRef}
          disabled={disabled}
          //defaultValueByIndex={1}
          defaultValue={selectedItem}
          onSelect={onSelect}
          defaultButtonText={"Select " + label}
          selectedText={selectedText}
          buttonTextAfterSelection={(selectedItem, index) => {
            return selectedItem?.title;
          }}
          rowTextForSelection={(item, index) => {
            return item?.title;
          }}
          renderDropdownIcon={(isOpened) => {
            return (
              <>
                {/* {isOpened && <Ionicons name="chevron-up" size={30} color="black" />}
                                {!isOpened && <Ionicons name="chevron-down" size={30} color="black" />} */}

                {/* <TouchableOpacity onPress={onClear}>
                                    <Ionicons
                                        style={{ marginRight: 0, paddingVertical: 7 }}
                                        name="ios-close"
                                        size={24}
                                        color="black"
                                    />
                                </TouchableOpacity> */}
              </>
            );
          }}
          dropdownIconPosition={"right"}
          dropdownStyle={styles.dropdown_Style}
          buttonStyle={styles.dropdown_ButtonStyle }
          buttonTextStyle={styles.dropdown_ButtonTextStyle}
          rowStyle={styles.dropdown_RowStyle}
          rowTextStyle={styles.dropdown_RowTextStyle}
          selectedRowStyle={styles.dropdown_SelectedRowStyle}
          search={true}
          searchInputStyle={styles.dropdown_SearchInputStyle}
          searchPlaceHolder={"Search Here"}
          searchPlaceHolderColor={"grey"}
          renderSearchInputLeftIcon={() => {
            return <Ionicons name="search" size={24} color="black" />;
          }}
          renderCustomizedRowChild={(item) => {
            return (
              <Text style={styles.dropdown_RowTextStyle}>{item.title}</Text>
            );
          }}
        />
      </View>
    </InputContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    width: "100%",
    
  },
  label: {
    fontSize: 18,
    color: GlobalStyle.Colors.Primary,
    flex: 1,
  },
  invalidLabel: {
    color: GlobalStyle.Colors.Error,
  },
  inputStyles: {
    container: {
      marginBottom: 0,
      // marginTop:12
    },
    label: {
      fontSize: size.size_16,

    },
  },
  //  Dropdown Styles
  dropdown_ButtonStyle: {
    width: "100%",
    height: 48,
    backgroundColor: "white",
    
    shadowColor: GlobalStyle.Colors.Shadow,
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.2,
    shadowRadius: 4, 
    // borderWidth:0.4,
    elevation:4
    ,borderRadius:8,
  

   
  },
  dropdown_ButtonTextStyle: {
    color: colors.textSec,
    textAlign: "left",
    fontSize: 14,
    fontFamily:neoFontFamily.semibold,
    paddingHorizontal: 0,
    marginHorizontal: 0,
  },
  dropdown_Style: { backgroundColor: colors.app_bg, borderRadius:8  },
  dropdown_RowStyle: {
    backgroundColor: "#EFEFEF",
    borderBottomColor: "#C5C5C5",
    justifyContent: "center",
    alignContent: "center",
    paddingTop:platformIos && 12
  },
  dropdown_RowTextStyle: {
    color: GlobalStyle.Colors.Primary,
    textAlign: "left",
    flexWrap: "wrap",
    flexDirection: "row",
    fontSize: 14,
    flex: 1,
    textAlignVertical: "center",
    paddingHorizontal: 12,
  },
  dropdown_SelectedRowStyle: { backgroundColor: "#CCC" },
  dropdown_SearchInputStyle: {
    backgroundColor: GlobalStyle.Colors.Secondary,
    borderRadius: 0,
    borderBottomWidth: 1,
    borderBottomColor: GlobalStyle.Colors.Accent,
  },
});
