import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from "react-native";
import useWIRList from "./useWIRList";
import GlobalStyle, { neoFontFamily, size } from "./../../../constants/GlobalStyle";
import WIRList_Item from "./../../../components/WIRList_Item/WIRList_Item";
import FilterModel from "./../../../components/UI/FilterModel";
import { useState, useEffect } from "react";
import PrimaryButton from "./../../../components/UI/PrimaryButton";
import { useMemo } from "react";
import { RouteName } from "../../../constants/RouteName";
import PrimaryText from "../../../components/UI/PrimaryText";
import Header from "../../../components/UI/Header";

export default function WIRList({ route, navigation }) {
  const [
    wirDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    filterList,
    filterParams,
    filterData,
    handleRefresh,
  ] = useWIRList(route, navigation);
  const [isModelOpen, setIsModelOpen] = useState(false);

  function onFilterPress(filterData) {
    filterList(filterData);
    setIsModelOpen(false);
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
        data={wirDataList}
        keyExtractor={(wirData) => wirData.Id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <WIRList_Item
              onEditPress={onEditPress}
              onDeletePress={onDeletePress}
              itemData={{ item }}
              type={listType}
            />
          </View>
        )}
      />
    </>
  );

  if (wirDataList.length === 0) {
    mainContent = (
      <View style={styles.loader}>
        <Text style={styles.loaderText}>No Details Available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Header title={"WIR"} />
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
        afterSelectData={filterData}
        closeModal={closeModal}
      />
      {isDataLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size={40} color={GlobalStyle.Colors.Accent} />
          <PrimaryText isCenter paddingTop={20} isBold>
            Loading Data...
          </PrimaryText>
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
    marginBottom: 140,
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
    paddingBottom: 100,
  },
  buttonContainer: {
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
