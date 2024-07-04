import { StyleSheet, Text } from "react-native";
import React from "react";
import GlobalStyle, { neoFontFamily, size } from "../../constants/GlobalStyle";
import { colors } from "../../utils/theme";

const PrimaryText = ({
  children,
  style,
  isWhite,
  isDanger,
  isLight,
  isRegular,
  isSemiBold,
  isExtraBold,
  size_8,
  size_10,
  size_12,
  size_14,
  size_16,
  size_18,
  size_20,
  size_24,
  size_28,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  isCenter,
  isRight,
  isColor,
  isBold,
  onPress,
  ...rest
}) => {
  
  let textalign = isCenter ? "center" : isRight ? "right" : "left";
  let color = isWhite
    ? GlobalStyle.Colors.white
    : isDanger
    ? GlobalStyle.Colors.Error
    : colors.black;

  let fontFamilys = isRegular
    ? neoFontFamily.regular
    : isSemiBold
    ? neoFontFamily.semibold
    : isBold
    ? neoFontFamily.bold
    : neoFontFamily.regular;

  let fontSize =
  size_10
  ? size.size_10:
    size_12
      ? size.size_12
      : size_16
      ? size.size_16
      : size_24
      ? size.size_24
      : size_18
      ? size.size_18
      : size_20
      ? size.size_20
      : size_28
      ? size.size_28
      : size.size_14;

  return (
    <Text
      onPress={onPress}
      style={[
        {
          color: isColor ? isColor : color,
          fontFamily: fontFamilys,
          fontSize: fontSize,
          textAlign: textalign,
          paddingTop,
          paddingBottom,
          paddingLeft,
          paddingRight,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};

export default PrimaryText;

const styles = StyleSheet.create({});
