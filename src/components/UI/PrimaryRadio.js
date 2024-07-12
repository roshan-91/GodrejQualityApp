import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import PrimaryText from "./PrimaryText";
import GlobalStyle from "../../constants/GlobalStyle";

const PrimaryRadio = ({ isTrue, handleRadio }) => {
  isTrue = isTrue == "pass" ? true : false;

  return (
    <View style={styles.root}>
      <TouchableOpacity
        style={styles.btnCard}
        onPress={() => handleRadio("pass")}
      >
        <TouchableOpacity
          onPress={() => handleRadio("pass")}
          style={[
            styles.btn,
            {
              backgroundColor: isTrue
                ? GlobalStyle.Colors.Teal
                : GlobalStyle.Colors.Transparent,
              borderColor: isTrue
                ? GlobalStyle.Colors.Teal
                : GlobalStyle.Colors.black,
            },
          ]}
        />
        <PrimaryText
          isSemiBold
          isColor={isTrue ? GlobalStyle.Colors.Teal : GlobalStyle.Colors.black}
        >
          Passed
        </PrimaryText>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleRadio("fail")}
        style={styles.btnCard}
      >
        <TouchableOpacity
          onPress={() => handleRadio("fail")}
          style={[
            styles.btn,
            {
              backgroundColor: isTrue
                ? GlobalStyle.Colors.Transparent
                : GlobalStyle.Colors.Error,
              borderColor: isTrue
                ? GlobalStyle.Colors.black
                : GlobalStyle.Colors.Error,
            },
          ]}
        />
        <PrimaryText
          isSemiBold
          isColor={isTrue ? GlobalStyle.Colors.black : GlobalStyle.Colors.Error}
        >
          Failed
        </PrimaryText>
      </TouchableOpacity>
    </View>
  );
};

export default PrimaryRadio;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-evenly",

    width: "80%",
  },
  btn: {
    height: 12,
    width: 12,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1.2,
  },
  btnCard: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});
