import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import PrimaryText from "./PrimaryText";
import GlobalStyle from "../../constants/GlobalStyle";

const Radio = ({ gpl, setGpl }) => {


  return (
    <View style={styles.root}>
      <View style={styles.radioContainer}>
        <TouchableOpacity
          onPress={() => setGpl(true)}
          style={[
            styles.touchableOpacity,
            {
              borderBottomColor: gpl ? GlobalStyle.Colors.white : GlobalStyle.Colors.DarkGrey,
              borderBottomWidth: gpl ? 2.6 :1.6,
            },
          ]}
        >
          <PrimaryText
             isColor={ gpl ? GlobalStyle.Colors.white  : GlobalStyle.Colors.LightGrey}
            isBold
            onPress={() => setGpl(true)}
            isCenter
            isSizeMedium
          >
            GPL User
          </PrimaryText>
        </TouchableOpacity>
      </View>
      <View style={styles.radioContainer}>
      <TouchableOpacity
          onPress={() => setGpl(true)}
          style={[
            styles.touchableOpacity,
            {
              borderBottomColor: !gpl ? GlobalStyle.Colors.white : GlobalStyle.Colors.DarkGrey,
              borderBottomWidth: !gpl ? 2.6 :1.6,
            },
          ]}
        >
          <PrimaryText
            isColor={ !gpl ? GlobalStyle.Colors.white  : GlobalStyle.Colors.LightGrey}
            isBold
            onPress={() => setGpl(false)}
            isCenter
            isSizeMedium
          >
            Non GPL User
          </PrimaryText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Radio;

const styles = StyleSheet.create({
  root: {
    justifyContent: "space-between",
    flexDirection: "row",
    width: "96%",
    alignSelf: "center",
    paddingTop: 28,


   
  },
  radio: {
    height: 14,
    width: 14,
    borderWidth: 1,
    borderRadius: 16,
    marginRight: 8,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },

  touchableOpacity: {
    flex: 1,
   paddingBottom:8
  },
});
