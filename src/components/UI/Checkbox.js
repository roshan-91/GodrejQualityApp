import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  FlatList,
} from "react-native";
import React, { useEffect, useState } from "react";
import PrimaryText from "./PrimaryText";
import GlobalStyle from "../../constants/GlobalStyle";
import * as stringManifest from  "../../utils/string.utils"

import  AntDesign  from "react-native-vector-icons/AntDesign";
import  Ionicons  from "react-native-vector-icons/Ionicons";

const Checkbox = ({
  data,
  label,
  onSelectActivity,
  onSelectName,
  invalid,
  value=[],
  
}) => {
  const [dropDown, setDropDown] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedNames, setSelectedNames] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [selectAll, setSelectAll] = useState(false);
  const [empItems, setEmpItems] = useState([]);






  const displayValue = value.length ? value?.map(item => item.title).join(", ") : '---';
  

  



  const handleToggle = () => {
    setDropDown(!dropDown);
  };

  const handleCheckboxToggle = (item) => {
    const isSelected = selectedItems.includes(item.id);

    if (isSelected) {
      setSelectedItems((prevItems) =>
        prevItems.filter((selectedItem) => selectedItem !== item.id)
      );
      setSelectedNames((prevItems) =>
        prevItems.filter((selectedItem) => selectedItem !== item.title)
      );
      setEmpItems((prevItems) =>
        prevItems.filter((selectedItem) => selectedItem !== item.title)
      );
    } else {
      setSelectedItems((prevItems) => [...prevItems, item.id]);
      setSelectedNames((prevItems) => [...prevItems, item.title]);
      setEmpItems((prevItems) => [
        ...prevItems,
        { title: item.title, id: item.id },
      ]);
    }
  };

console.log(
  "valueee", value
)
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
      setSelectedNames([]);
      setEmpItems([]);
      
    } else {
      const allItemIds = data.map((item) => item.id);
      setSelectedItems(allItemIds);
      setSelectedNames(data.map((item) => item.title));
      setEmpItems(data)

    }
    setSelectAll(!selectAll);
  };

  useEffect(() => {
    if (selectedItems) {
      onSelectActivity(empItems);
      onSelectName(selectedNames);
    }
  }, [selectedItems]);

  const filteredData = data?.filter((item) =>
    item?.title?.toLowerCase().includes(searchInput.toLowerCase())
  );

console.log(
  'ssss', stringManifest.GetMinifiedString( displayValue  , 80))
  return (
    <View
      style={[
        styles.container,
        {
          borderBottomWidth: dropDown ? 0 : 2,
          borderBottomColor: GlobalStyle.Colors.LightGrey,
        },
      ]}
    >
      <PrimaryText
        paddingTop={8}
        paddingLeft={4}
        isBold
        isColor={
          invalid ? GlobalStyle.Colors.Error : GlobalStyle.Colors.DarkGrey
        }
      >
        {`${label}`}
      </PrimaryText>
      <TouchableOpacity style={styles.labelContainer} onPress={handleToggle}>
        <PrimaryText isBold paddingLeft={8} paddingRight={12} isSizeMedium>
          {value ? stringManifest.GetMinifiedString( displayValue  , 80): `Select ${label}`}
        </PrimaryText>
        <AntDesign
          name={dropDown ? "caretup" : "caretdown"}
          size={16}
          color={GlobalStyle.Colors.Blue}
        />
      </TouchableOpacity>

      {dropDown && (
        <View style={styles.cardContainer}>
         

          <View style={styles.searchField}>
            <Ionicons
              name={"search"}
              size={20}
              color={GlobalStyle.Colors.Primary}
            />

            <TextInput
              placeholder="Search Here"
              style={{ paddingLeft: 16 }}
              onChangeText={(e) => setSearchInput(e)}
            />
          </View>

          <FlatList
            nestedScrollEnabled={true}
            data={filteredData}
            keyExtractor={(item) => `activities${item.id}`}
            renderItem={({ item, index }) => {
              const isSelected = selectedItems.includes(item.id);
              return (
                <View style={styles.itemCard}>
                  <TouchableOpacity
                    onPress={() => handleCheckboxToggle(item)}
                    style={styles.subContainer}
                  >
                    {isSelected && (
                      <Ionicons
                        name={"checkmark"}
                        size={16}
                        color={GlobalStyle.Colors.Teal}
                      />
                    )}
                  </TouchableOpacity>

                  <PrimaryText
                    style={{ marginRight: 16 }}
                    isColor={
                      isSelected
                        ? GlobalStyle.Colors.Teal
                        : GlobalStyle.Colors.Primary
                    }
                    isSizeExtraSmall
                  >
                    {item.title}
                  </PrimaryText>
                </View>
              );
            }}
            ListEmptyComponent={() => (
              <PrimaryText isCenter isSemiBold paddingVertical={20}>
                No Data Found...
              </PrimaryText>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default Checkbox;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 4,
    // maxHeight:300,
  },
  selectAllCard: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  subContainer: {
    height: 20,
    width: 20,
    borderWidth: 1,
    marginRight: 12,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  itemCard: {
    paddingVertical: 8,
    marginHorizontal: 16,
    borderBottomWidth: 1,
    paddingLeft: 8,
    flexDirection: "row",

    alignItems: "center",
    // marginTop:8,
    paddingTop: 12,
  },
  searchField: {
    flexDirection: "row",
    marginHorizontal: 20,
    paddingVertical: 8,
    borderBottomWidth: 1.6,
  },
  labelContainer: {
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 8,
  },
  cardContainer: {
    borderWidth: 1.6,
    marginBottom: 12,
    maxHeight: 280,
    borderRadius: 8,
    paddingBottom: 20,

  },
});
