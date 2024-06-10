import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from "react-native";
import React from "react";
import usePDProjectList from "./usePDProjectList";
import GlobalStyle, {
  neoFontFamily,
  size,
} from "../../../../constants/GlobalStyle";
import PrimaryButton from "../../../../components/UI/PrimaryButton";
import PrimaryText from "../../../../components/UI/PrimaryText";
import PDReview_Item from "../../../../components/PDReview/PDReview_Item";
import PDReviewHistoryItem from "../../../../components/PDReview/PDReviewHistory_item";
import PDReviewProjectList_Item from "../../../../components/PDReview/PDReviewProjectList_Item";

const PDProjectList = ({ route, navigation }) => {
  const [
    pdReviewListData,
    isDataLoading,
    error,
    handleRefresh,
    handleAddPDReview,
  ] = usePDProjectList(route, navigation);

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
    <View style={{ marginTop: 20 }}>
      <FlatList
        style={styles.list}
        data={pdReviewListData}
        keyExtractor={(item) => item?.projectId}
        renderItem={({ item, index }) => {
          return (
            <View key={`pdreview${index}`} style={styles.listItem}>
              <PDReviewProjectList_Item
                itemData={{ item }}
                handleAddPDReview={() => handleAddPDReview(item)}
              />
            </View>
          );
        }}
      />
    </View>
  );




  return (
    <View style={styles.root}>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          textStyles={{
            fontSize: size.md,
            fontFamily: neoFontFamily.semibold,
            color: "#333",
          }}
          title="Refresh"
          buttonStyles={{ ...styles.cameraButton }}
          onPress={() => handleRefresh()}
        />
      </View>

      {isDataLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size={40} color={GlobalStyle.Colors.Accent} />
          <PrimaryText isCenter paddingTop={20} isBold>
            Loading Data...
          </PrimaryText>
        </View>
      ) : pdReviewListData?.length === 0 ? (
        <View style={styles.loader}>
          <PrimaryText isSemiBold isCenter>
            No data found
          </PrimaryText>
        </View>
      ) : (
        <View style={styles.container}>{mainContent}</View>
      )}
    </View>
  );
};

export default PDProjectList;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    paddingBottom: 20,
    marginBottom: 80,
    marginTop: 20,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  listItem: {
    marginBottom: 20,
  },
  loader: {
    alignContent: "center",
    justifyContent: "center",
    minHeight: "100%",
    paddingBottom: 120,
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
