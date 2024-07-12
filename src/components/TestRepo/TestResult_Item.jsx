import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import PrimaryText from "../UI/PrimaryText";
import GlobalStyle from "../../constants/GlobalStyle";

const TestResult_Item = ({ itemData, index  , handleRemove }) => {


  return (
    <View style={styles.root}>
      <View style={styles.card}>
        <PrimaryText isSemiBold isColor={GlobalStyle.Colors.Teal}>Result {index + 1}</PrimaryText>
        <TouchableOpacity style={styles.btn} onPress={handleRemove}>
          <PrimaryText isSizeExtraSmall isSemiBold>
            Remove
          </PrimaryText>
        </TouchableOpacity>
      </View>
      <View style={{paddingHorizontal:10}}>
      <PrimaryText isSemiBold>
         Name {"  "} : {itemData.TestName}
      </PrimaryText>
      <PrimaryText isSemiBold>
         Value {"   "} : {itemData.TestValue}{" "}
      </PrimaryText>
      <PrimaryText isSemiBold>
         Result {"  "} : {itemData.TestResult}{" "}
      </PrimaryText>
      <PrimaryText isSemiBold>
         Remark : {itemData?.TestRemark? itemData.TestRemark: "---" }{" "}
      </PrimaryText>
      </View>
    </View>
  );
};

export default TestResult_Item;

const styles = StyleSheet.create({
  root: {
    paddingTop: 8,
    paddingHorizontal: 4,
    borderBottomWidth:1.2,
    paddingBottom:8

  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  btn: {
    borderWidth: 1.2,
    borderRadius: 4,
    padding: 2,
    paddingHorizontal: 4,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: GlobalStyle.Colors.black,
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.2,
    shadowRadius: 4, 
    borderWidth:1.2

  },
});
