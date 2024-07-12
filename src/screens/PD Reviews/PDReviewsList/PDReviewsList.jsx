import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import usePDReviewsList from "./usePDReviewsList";
import GlobalStyle, {
  neoFontFamily,
  size,
} from "../../../constants/GlobalStyle";
import PrimaryButton from "../../../components/UI/PrimaryButton";
import PrimaryText from "../../../components/UI/PrimaryText";
import PDReview_Item from "../../../components/PDReview/PDReview_Item";
import PDReviewHistoryItem from "../../../components/PDReview/PDReviewHistory_item";
import PDPendingProject_Item from "../../../components/PDReview/PDPendingProject_Item";
import SafeView from "../../../components/UI/SafeView";
import Header from "../../../components/UI/Header";
import Loader from "../../../components/UI/Loader";
import { colors } from "../../../utils/theme";

const PDReviewsList = ({ route, navigation }) => {
  const [
    pdReviewListData,
    isDataLoading,
    error,
    weekNo,
    monthNo,
    listType, 
    handleRefresh,
    handleAddReview,
    handlePendingReview,
    handleHistory,
    handleAddPending,
  ] = usePDReviewsList(route, navigation);
  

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
        keyExtractor={(item) => item?.reviewId}
        renderItem={({ item, index }) => {
          return (
            <View key={`pdreview${index}`} style={styles.listItem}>
              <PDReview_Item
                handleAddReview={() => handleAddReview(item)}
                itemData={{ item }}
                weekNo={weekNo}
                monthNo={monthNo}
                listType={listType}
                handlePendingReview={() => handlePendingReview(item)}
              />
            </View>
          );
        }}
      />
    </View>
  );

  if (listType == 2) {
    mainContent = (
      <View style={{ marginTop: 20 }}>
        <FlatList
          style={styles.list}
          data={pdReviewListData}
          keyExtractor={(item, index) => index}
          renderItem={({ item, index }) => {
            return (
              <View
                key={`pdreviewHi${index}${listType}`}
                style={styles.listItem}
              >
                <PDPendingProject_Item
                  itemData={item}
                  handleAddPending={() => handleAddPending(item)}
                />
              </View>
            );
          }}
        />
      </View>
    );
  }

  let noDataFoundMessage = "No Data Found.";
  if (listType == 3) {
    noDataFoundMessage =
      "Looks like there's no PD review history for this month; likely because there were no PD reviews submitted.";
  }

  if (listType == 3) {
    mainContent = (
      <View style={{ marginTop: 20 }}>
        <FlatList
          style={styles.list}
          showsVerticalScrollIndicator={false}
          data={pdReviewListData}
          keyExtractor={(item ,index) => index}
          renderItem={({ item, index }) => {
            return (
              <View
                key={`pdreviewHi${index}${listType}`}
                style={styles.listItem}
              >
                <PDReviewHistoryItem
                  itemData={item}
                  handleHistory={() => handleHistory(item)}
                />
              </View>
            );
          }}
        />
      </View>
    );
  }

  return (
    <SafeView style={styles.root}>
      <Header title={'Review List'} refreshBtn={true} onTapRefresh={() => handleRefresh()}/>
      

      { pdReviewListData?.length === 0 ? (
        <View style={styles.loader}>
          <PrimaryText isSemiBold isCenter>
            {noDataFoundMessage}
          </PrimaryText>
        </View>
      ) : (
        isDataLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size={80} color={colors.pri} />
          </View>
        ) : (
          <View style={styles.container}>{mainContent}</View>
        )
      )}
      
    </SafeView>
  );
};

export default PDReviewsList;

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
