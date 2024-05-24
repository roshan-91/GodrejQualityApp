import { TouchableOpacity, View, Text, StyleSheet , ActivityIndicator } from "react-native";
import GlobalStyle from "./../../constants/GlobalStyle.js";
import  Ionicons  from "react-native-vector-icons/Ionicons";
import { useEffect, useState } from "react";
import PrimaryText from "./PrimaryText.js";

export default function PrimaryButton({
  title = "",
  onPress,
  buttonStyles,
  textStyles,
  iconName,
  isLoading = false , 
  textColor,



}) {
  buttonStyles = StyleSheet.create({
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    padding: 8,
    flexDirection: "row",
    backgroundColor: GlobalStyle.Colors.Primary,
   
    ...buttonStyles,
  });

  textStyles = StyleSheet.create({
    color: textColor ? textColor :  GlobalStyle.Colors.Secondary,
    fontSize: 16,
    marginLeft: iconName && 10,
    ...textStyles,
  });


  return (
    <TouchableOpacity
      activeOpacity={0.4}
      style={[buttonStyles]}
      onPress={onPress}
      disabled={isLoading}      
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={textStyles.color} />
      ) : (
        <>
          {iconName && (
            <Ionicons
              name={iconName}
              size={textStyles.fontSize * 1.2}
              color={textStyles.color}
            />
          )}
          {title.length > 0 && <PrimaryText style={textStyles}>{title}</PrimaryText>}
        </>
      )}
    </TouchableOpacity>
  );
}
