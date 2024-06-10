import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
} from "react-native";
import React from "react";
import useGeoFenceList from "./useGeoFenceList";
import PrimaryText from "../../../components/UI/PrimaryText";
import PrimaryButton from "../../../components/UI/PrimaryButton";
import GlobalStyle, { neoFontFamily, size } from "../../../constants/GlobalStyle";
import Geo_Fens_Item from "../../../components/GeoFensList_item/Geo_Fens_Item";

const GeoFenceList = ({ route, navigation }) => {
  const [geoFenceList, isDataLoading, error, handleDelete , handleEdit , handleRefresh] = useGeoFenceList(
    route,
    navigation
  );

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
        data={geoFenceList}
        keyExtractor={(item) => item?.Id}
        renderItem={({ item, index }) => {
          return (
            <View key={`pdreview${index}`} style={styles.listItem}>
             <Geo_Fens_Item itemData = {item} handleDelete={()=>handleDelete(item.Id)}
             
             handleEdit={()=>handleEdit(item)}/>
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
      ) : geoFenceList?.length === 0 ? (
        <View style={styles.loader}>
          <PrimaryText isSemiBold isCenter>
            {"No Data Found."}
          </PrimaryText>
        </View>
      ) : (
        <View style={styles.container}>{mainContent}</View>
      )}
    </View>
  );
};

export default GeoFenceList;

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
