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
import { ConvertToUserFormat } from "../../utils/datetime.utils";
import PrimaryText from "../UI/PrimaryText";

const UpcomingAudit_list_Item = ({ itemData, onNextPress }) => {
  itemData = itemData.item;
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility((currData) => {
      return !currData;
    });
  };
  const endDate = new Date(itemData.EndDate);
  const currentDate = new Date();
  currentDate.setDate(currentDate.getDate() + 1);

  if (endDate < currentDate.toISOString()) {
    Alert.alert(
      "End Date Error",
      "Please refresh all the data from main menu as the end date of planner is earlier than the current date."
    );
  }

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
            </PrimaryText>
            <PrimaryText isSemiBold isWhite>
              Start Date : {ConvertToUserFormat(itemData.StartDate)}
            </PrimaryText>
          </View>
          <View>
            <PrimaryText isSemiBold isWhite paddingBottom={4}>
              ID : {itemData.OnlineId}
            </PrimaryText>
            <PrimaryText isSemiBold isWhite>
              End Date : {ConvertToUserFormat(itemData.EndDate)}
            </PrimaryText>
          </View>
        </>
      </TouchableHighlight>
      {detailsVisibility && (
        <TouchableHighlight>
          <>
            <View style={styles.body}>
              <PrimaryText>Phase : {itemData.PhaseName}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText>Tower : {itemData.TowerName}</PrimaryText>
            </View>
            <View style={styles.btnContainer}>
              <PrimaryButton
                title="Next"
                buttonStyles={styles.button}
                textStyles={styles.buttonText}
                onPress={onNextPress}
              />
            </View>
          </>
        </TouchableHighlight>
      )}
    </View>
  );
};

export default UpcomingAudit_list_Item;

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
    //backgroundColor: '#353b48',
    //backgroundColor: GlobalStyle.Colors.Primary,
    paddingHorizontal: 10,
    paddingVertical: 8,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 3,
    // borderBottomColor: GlobalStyle.Colors.Error,
    // borderBottomWidth: 5,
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
