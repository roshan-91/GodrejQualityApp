import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  FlatList,
} from "react-native";
import React, { useState } from "react";
import PrimaryButton from "../../../../components/UI/PrimaryButton";
import GlobalStyle, {
  neoFontFamily,
  size,
} from "../../../../constants/GlobalStyle";
import FilterModel from "../../../../components/UI/FilterModel";

import useUpcomingAuditList from "./useAuditPlanner";
import UpcomingAudit_list_Item from "../../../../components/UpcomingAudit_list_Item/UpcomingAudit_list_Item";
import PrimaryText from "../../../../components/UI/PrimaryText";
import SafeView from "../../../../components/UI/SafeView";
import Header from "../../../../components/UI/Header";
import Loader from "../../../../components/UI/Loader";

const AuditPlanner = ({ route, navigation }) => {
  const [
    auditDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    filterList,
    activityComboData,
    filterParams,
    filterData,
    handleRefresh,
  ] = useUpcomingAuditList(route, navigation);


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
      showsVerticalScrollIndicator={false}
        style={styles.list}
        data={auditDataList}
        keyExtractor={(auditData) => auditData.OnlineId}
        renderItem={({ item }) => {
          return (
            <View style={styles.listItem}>
              <UpcomingAudit_list_Item
                itemData={{ item }}
                onNextPress={() =>
                  navigation.navigate("AUDITNew", { auditData: item })
                }
              />
            </View>
          );
        }}
      />
    </>
  );
 
  if (auditDataList?.length === 0) {
    mainContent = (
      <View style={styles.loader}>
        <PrimaryText isCenter isSizeMedium isBold>No Details Available</PrimaryText>
      </View>
    );
  }
  
  return (
    <SafeView style={styles.root}>
    <Header title={'Audit Planner List' } refreshBtn={true} onTapRefresh={handleRefresh} onTapFilter={() => setIsModelOpen(true)}/>
     
      <FilterModel
        isVisible={isModelOpen}
        onClosePressed={() => {
          setIsModelOpen(false); 
        }}
        activityComboDataDefault={activityComboData}
        onSavePressed={onFilterPress}
        afterSelectData={filterData}
        upcomingAuditModal={true}
        closeModal={closeModal}
      />
  
        <View style={styles.container}>{mainContent}</View>
  
            <Loader loading={isDataLoading} />

    </SafeView>
  );
};

export default AuditPlanner;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    paddingBottom: 20,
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
