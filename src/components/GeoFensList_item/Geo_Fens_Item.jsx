import {
  StyleSheet,
  Text,
  View,
  TouchableHighlight,
  Alert,
} from "react-native";

import React, { useState } from "react";
import GlobalStyle, { neoFontFamily } from "../../constants/GlobalStyle";
import * as StringHelper from "./../../utils/string.utils";
import PrimaryButton from "../UI/PrimaryButton";
import PrimaryText from "../UI/PrimaryText";

const Geo_Fens_Item = ({ itemData , handleDelete, handleEdit }) => {
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility((currData) => {
      return !currData;
    });
  };

  let buttonGroup = (
    <View style={{ ...styles.body, borderBottomWidth: 0 }}>
      <PrimaryButton
        title="Delete"
        buttonStyles={styles.buttonDelete}
        textStyles={styles.buttonTextDelete}
        onPress={handleDelete}
      />
      <PrimaryButton
        title="Edit"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={handleEdit}
      />
    </View>
  );
  return (
    <View style={styles.root}>
      <TouchableHighlight
        style={{ ...styles.header }}
        onPress={toggleVisibility}
        x
      >
        <>
          <View>
            <PrimaryText isSemiBold isWhite paddingBottom={4}>
              Project N. :{" "}
              {StringHelper.GetMinifiedString(itemData.ProjectName, 15)}
            </PrimaryText >
            <PrimaryText isSemiBold isWhite paddingBottom={2}>Phase :  {StringHelper.GetMinifiedString(itemData.PhaseName, 10)}</PrimaryText>

            
          </View>
          <View>
            <PrimaryText isSemiBold isWhite paddingBottom={4}>
              ID : {itemData.Id}
            </PrimaryText>
            <PrimaryText isSemiBold isWhite paddingBottom={2}>Tower :  {StringHelper.GetMinifiedString(itemData.TowerName, 10)}</PrimaryText>
          </View>
        </>
      </TouchableHighlight>
      {detailsVisibility && (
        <TouchableHighlight>
          <>
            <View style={styles.body}>
              <PrimaryText>Latitude : {itemData.Latitude}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText>Longitude : {itemData.Longitude}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText>Radius : {itemData.Radius}</PrimaryText>
            </View>
            <View style={styles.btnContainer}>
             {buttonGroup}
            </View>
          </>
        </TouchableHighlight>
      )}
    </View>
  );
};

export default Geo_Fens_Item;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "white",
    borderColor: "#2e3131",
    borderWidth: 1,
    borderRadius: 5,
  },
  header: {
    backgroundColor: "#2e3131",
    paddingHorizontal: 10,
    paddingVertical: 8,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 3,
  },
  btnContainer: {
    paddingVertical: 8,
  },
  headerTextPrimary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: "open-sans-bold",
    fontSize: 18,
    paddingBottom: 5,
  },
  headerTextSecondary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: "open-sans-bold",
    fontSize: 16,
  },
  body: {
    paddingHorizontal: 10,
    paddingVertical: 6,

    borderColor: "#CDCDCD",
    borderBottomWidth: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bodyText: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: "open-sans",
    fontSize: 16,
  },
  bodyTextBold: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: "open-sans-bold",
    fontSize: 16,
  },
  button: {
    backgroundColor: GlobalStyle.Colors.Accent,
    borderRadius: 8,
    width: "48%",
    alignSelf: "center",
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1.2,
    paddingVertical: 8,

    marginVertical: 4,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: 16,
  },
  buttonDelete: {
    backgroundColor: "transparent",
    borderRadius: 3,
    width: "48%",
    alignSelf: "center",
    borderColor: GlobalStyle.Colors.Error,
    borderWidth: 1.2,
    paddingVertical: 8,
    marginVertical: 4,
  },
  buttonTextDelete: {
    color: GlobalStyle.Colors.Error,
    fontFamily: neoFontFamily.semibold,
    fontSize: 16,
  },
  buttonSecondary: {
    backgroundColor: "transparent",
    borderRadius: 3,
    width: "48%",
    alignSelf: "center",
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1.5,
    padding: 3,
  },
  buttonTextSecondary: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: "open-sans",
    fontSize: 20,
  },
  onlineStatusContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  onlineIndicator: {
    minHeight: 20,
    minWidth: 20,
    borderRadius: 20,
  },
});
