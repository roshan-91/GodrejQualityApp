import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableHighlight } from "react-native";
import GlobalStyle, { neoFontFamily, size } from "../../constants/GlobalStyle";
import PrimaryButton from "../UI/PrimaryButton";
import Enums from "../../constants/Enums";
import * as StringHelper from "./../../utils/string.utils";
import PrimaryText from "../UI/PrimaryText";
import { getMonthName } from "../../utils/uiHelper.utils";
import { RouteName } from "../../constants/RouteName";

const PDReviewHistoryItem = ({ itemData, navigation, handleHistory }) => {
  const [detailsVisibility, setDetailsVisibility] = useState(false);
 
 

  



  const toggleVisibility = () => {
    setDetailsVisibility((currData) => {
      return !currData;
    });
  };

  const onHistoryPress = () => {
    handleHistory();
  };

  if (itemData.length == 0) {
    return (
      <View style={styles.loader}>
        <Text style={styles.loaderText}>No Details Available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      
 
        <TouchableHighlight>
          <>
          <View style={styles.body}>
              <PrimaryText isSemiBold>
                Pd Id : {itemData.pdId}
                
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Project Name :{" "}
                {StringHelper.GetMinifiedString(itemData?.projectName, 20)}{" "}
              </PrimaryText>
            </View>
            

            <PrimaryButton
              title="View History"
              buttonStyles={styles.button}
              textStyles={styles.buttonText}
              onPress={() => onHistoryPress()}
            />
          </>
        </TouchableHighlight>

    </View>
  );
};

export default PDReviewHistoryItem;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "white",
    borderColor: "#2e3131",
    borderWidth: 1,
    borderRadius: 8,
  },
  header: {
    backgroundColor: "#2e3131",
    //backgroundColor: '#353b48',
    //backgroundColor: GlobalStyle.Colors.Primary,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 3,
    borderBottomColor: "#2e3131",
  },
  headerTextPrimary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: "open-sans-bold",
    fontSize: 18,
    paddingBottom: 5,
    borderBottomColor: "#CCCCCC",
    borderBottomWidth: 1,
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
    marginVertical: 8,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: size.sm,
  },
  buttonDelete: {
    backgroundColor: "transparent",
    borderRadius: 8,
    width: "48%",
    alignSelf: "center",
    borderColor: GlobalStyle.Colors.Error,
    borderWidth: 1.2,
    paddingVertical: 8,
    marginVertical: 4,
  },
  buttonTextDelete: {
    color: GlobalStyle.Colors.Error,
    fontFamily: "open-sans",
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
  loader: {
    alignContent: "center",
    justifyContent: "center",
    minHeight: "100%",
    paddingBottom: 100,
  },
  loaderText: {
    alignContent: "center",
    textAlign: "center",
    fontFamily: "open-sans",
    fontSize: 20,
    marginTop: 20,
  },
});
