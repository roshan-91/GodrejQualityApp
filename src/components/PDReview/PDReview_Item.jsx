import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableHighlight } from "react-native";
import GlobalStyle, { neoFontFamily, size } from "../../constants/GlobalStyle";
import PrimaryButton from "../UI/PrimaryButton";
import Enums from "../../constants/Enums";
import * as StringHelper from "./../../utils/string.utils";
import PrimaryText from "../UI/PrimaryText";
import { getMonthName } from "../../utils/uiHelper.utils";
import { ConvertToUserFormat } from "../../utils/datetime.utils";

export default function PDReview_Item({
  itemData,
  handleAddReview,
  monthNo,
  weekNo,
  listType,
  handlePendingReview,
}) {
  itemData = itemData?.item;

 

  const [detailsVisibility, setDetailsVisibility] = useState(false);

  let headerBorderColor = GlobalStyle.Colors.Yellow;

  if (itemData.isFilled) {
    headerBorderColor = GlobalStyle.Colors.Success;
  }
  const toggleVisibility = () => {
    setDetailsVisibility((currData) => {
      return !currData;
    });
  };


  let buttonGroup = weekNo === itemData.reviewId && (
    <PrimaryButton
      title={itemData.isFilled ? "Edit Review" : "Add Review"}
      buttonStyles={styles.button}
      textStyles={styles.buttonText}
      onPress={handleAddReview}
    />
  );
  if (listType === Enums.PDREVIEW_LIST_TYPE.PENDING_PDREVIEW) {
    buttonGroup = (
      <PrimaryButton
        title={"Add Pending Review"}
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={handlePendingReview}
      />
    );
  }

  return (
    <View style={styles.root}>
      <TouchableHighlight
        style={{ ...styles.header, borderBottomColor: headerBorderColor }}
        onPress={toggleVisibility}
      >
        <>
          <View>
            <PrimaryText isWhite isSemiBold isSizeMedium paddingBottom={4}>
              Week No : {itemData?.reviewId}
            </PrimaryText>

            <PrimaryText isSemiBold isWhite>
              Project Name :{" "}
              {itemData.projectName
                ? StringHelper.GetMinifiedString(itemData?.projectName, 12)
                : "---"}{" "}
            </PrimaryText>
          </View>
          <View>
            <PrimaryText isWhite isSemiBold paddingBottom={4}>
              Filled : {itemData?.isFilled ? "Yes" : "No"}
            </PrimaryText>

            <PrimaryText isWhite isSemiBold paddingBottom={4}>
              PD ID : {itemData.pdId}
            </PrimaryText>
          </View>
        </>
      </TouchableHighlight>
      {detailsVisibility && (
        <TouchableHighlight>
          <>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Month : {getMonthName(monthNo)}
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                PD on Leave : {itemData.isPDOnLeave  ? "Yes" : "No" }
              </PrimaryText>
              <PrimaryText isSemiBold>
                Review Date :{" "}
                {itemData.reviewDate
                  ? ConvertToUserFormat(itemData.reviewDate)
                  : "--/--/----"}
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Previous QSI :{" "}
                {itemData.previousQSI > 1 ? itemData.previousQSI : "0.00"}
              </PrimaryText>
              <PrimaryText isSemiBold>
                Targeted QSI :{" "}
                {itemData.targetedQSI ? itemData.targetedQSI : "---"}
              </PrimaryText>
            </View>
            {/* <View style={styles.body}>
              <PrimaryText isSemiBold>
                Key Action Points :{" "}
                {itemData.actionPoints
                  ? StringHelper.GetMinifiedString(itemData?.actionPoints, 28)
                  : "---"}
              </PrimaryText>
            </View> */}
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Issues Discussed :{" "}
                {itemData.qualityIssuesDiscussed
                  ? StringHelper.GetMinifiedString(
                      itemData?.qualityIssuesDiscussed,
                      28
                    )
                  : "---"}
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Progress on Issues:{" "}
                {itemData.qualityIssuesDiscussed
                  ? StringHelper.GetMinifiedString(itemData?.actionPoints, 28)
                  : "---"}
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Attendees:{" "}
                {itemData.attendees
                  ? StringHelper.GetMinifiedString(itemData?.attendees, 28)
                  : "---"}
              </PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText isSemiBold>
                Comments:{" "}
                {itemData.comments
                  ? StringHelper.GetMinifiedString(itemData?.comments, 28)
                  : "---"}
              </PrimaryText>
            </View>

            {buttonGroup}
          </>
        </TouchableHighlight>
      )}
    </View>
  );
}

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
    borderBottomColor: GlobalStyle.Colors.Error,
    borderBottomWidth: 5,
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
});
