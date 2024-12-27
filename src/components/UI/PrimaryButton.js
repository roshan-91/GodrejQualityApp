import { TouchableOpacity, View, Text, StyleSheet, ActivityIndicator } from "react-native";
import GlobalStyle from "./../../constants/GlobalStyle.js";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useEffect, useState } from "react";
import PrimaryText from "./PrimaryText.js";
import { colors, commonStyles } from "../../utils/theme.js";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";

export default function PrimaryButton({
  title = "",
  onPress,
  buttonStyles,
  textStyles,
  iconName,
  isLoading = false,
  textColor,
  transparent,
  mandatory=false ,
  
}) {
  const dynamicButtonStyles = StyleSheet.create({
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 4,
    padding: 8,
    flexDirection: "row",
    backgroundColor: transparent ? 'transparent' : '#57A8E0',
    borderWidth: transparent ? 1.4 : 0,
    borderColor: transparent ? colors.btn : (textColor ? textColor : GlobalStyle.Colors.Secondary),
    ...buttonStyles,
  });

  const dynamicTextStyles = StyleSheet.create({
    color: transparent ? colors.btn : (textColor ? textColor : GlobalStyle.Colors.Secondary),
    fontSize: 16,
    marginLeft: iconName ? 10 : 0,
    ...textStyles,
  });


  return (
    <TouchableOpacity
      activeOpacity={0.4}
      style={dynamicButtonStyles}
      onPress={onPress}
      disabled={isLoading}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={dynamicTextStyles.color} />
      ) : (
        <>
          {iconName && (
            <Ionicons
              name={iconName}
              size={dynamicTextStyles.fontSize * 1.2}
              color={dynamicTextStyles.color}
            />
          )}
          {title.length > 0 && <PrimaryText isSemiBold style={dynamicTextStyles}>{title}</PrimaryText>}
        </>
      )}
    {mandatory && <FontAwesome5  name='asterisk' style={styles.mandatoryMark} size={6} color={colors.error} />}
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    // alignItems: "center",
  },
  mandatoryMark: {
   position:"absolute",
   top:-10,
   left:0
  },
});