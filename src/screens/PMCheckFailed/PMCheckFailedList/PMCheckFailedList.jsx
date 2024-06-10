import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from "react-native";

import NCList_Item from "../../../components/NCList_Item/NCList_Item";
import usePMCheckFailedList from "./usePMCheckFailedList";
import GlobalStyle, { neoFontFamily, size } from "../../../constants/GlobalStyle";
import PrimaryButton from "../../../components/UI/PrimaryButton";
import FilterModel from "../../../components/UI/FilterModel";
import { useState } from "react";
import PrimaryText from "../../../components/UI/PrimaryText";

export default function PMCheckFailedList({ route, navigation }) {
  const [
    ncDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    onAddRemarksPress,
    filterList,
    activityComboData,
    filterParams,
    filterData,
    handleRefresh
  ] = usePMCheckFailedList(route, navigation);

  const [isModelOpen, setIsModelOpen] = useState(false);

  function onFilterPress(filterData) {
    setIsModelOpen(false);
    filterList(filterData);
  }
  const closeModal = () => {
    setIsModelOpen(false);
  };

  
  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={{ ...styles.loaderText, color: GlobalStyle.Colors.Error }}>
          Error : {error.toString()}
        </Text>
      </View>
    );
  }

  let mainContent = (
    <>
      <FlatList
        style={styles.list}
        data={ncDataList}
        keyExtractor={(ncData) => ncData.Id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <NCList_Item
              onEditPress={onEditPress}
              onDeletePress={onDeletePress}
              onAddRemarksPress={onAddRemarksPress}
              itemData={{ item }}
              type={listType}
            />
          </View>
        )}
      />
    </>
  );

  if (ncDataList.length === 0) {
    mainContent = (
      <View style={styles.loader}>
        <Text style={styles.loaderText}>No Details Available.</Text>
      </View>
    );
  }
 

  return (
    <View style={styles.root}>
      <View
        style={styles.buttonContainer}
      >
        <PrimaryButton
          buttonStyles={{
            ...styles.cameraButton,
            marginRight: 8,

            backgroundColor: filterParams
              ? GlobalStyle.Colors.Error
              : GlobalStyle.Colors.Success,
          }}
          textStyles={{
            fontSize: size.md,
            fontFamily: neoFontFamily.semibold,
            color: "#333",
          }}
          title="Filter"
          onPress={() => setIsModelOpen(true)}
        />
        <PrimaryButton
          textStyles={{
            fontSize: size.md,
            fontFamily: neoFontFamily.semibold,
            color: "#333",
          }}
          title="Refresh"
          buttonStyles={{ ...styles.cameraButton }}
          onPress={handleRefresh}
        />
      </View>
      <FilterModel
        isVisible={isModelOpen}
        onClosePressed={() => {
          setIsModelOpen(false); 
        }}
        onSavePressed={onFilterPress}
        activityComboDataDefault={activityComboData}
        afterSelectData={filterData}
        closeModal={closeModal}
      />
     {isDataLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size={40} color={GlobalStyle.Colors.Accent} />
          <PrimaryText isCenter paddingTop={20} isBold>Loading Data...</PrimaryText>
          
        </View>
      ) : (
        <View style={styles.container}>{mainContent}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    paddingBottom: 20,
    flex: 1,
  },
  list: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  listItem: {
    marginBottom: 20,
  },
  loader: {   
    alignContent: "center",
    justifyContent: "center",
    minHeight: "100%",
    paddingBottom:100
   
  },
  buttonContainer:{
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "90%",
    alignSelf: "center",
  },
  loaderText: {
    alignContent: "center",
    textAlign: "center",
    fontFamily: "open-sans",
    fontSize: 20,
    marginTop: 20,
  },
  cameraButton: {
    backgroundColor: GlobalStyle.Colors.Success,
    height: 40,
    borderRadius: 3,
    width: "80%",
    flex: 1,
  },
 
  
});
