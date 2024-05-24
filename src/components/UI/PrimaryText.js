import { StyleSheet, Text } from "react-native";
import React from "react";

import GlobalStyle, { neoFontFamily, size } from "../../constants/GlobalStyle";

const PrimaryText = ({
  children,
  style,
  isWhite,
  isDanger,
  isLight,
  isRegular,
  isSemiBold,
  isExtraBold,
  isSizeExtraSmall,
  isSizeSmall,
  isSizeMedium,
  isSizeTitle, 
  isSizeLarge,
  isSizeMedimLarge,
  isSizeExtraLarge,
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
    : GlobalStyle.Colors.Primary;

  let fontFamilys = isRegular
    ? neoFontFamily.regular
    : isSemiBold
    ? neoFontFamily.semibold
    : isBold
    ? neoFontFamily.bold
    : neoFontFamily.regular;

  let fontSize = isSizeExtraSmall
    ? size.xsm
    : isSizeMedium
    ? size.md
    : isSizeTitle
    ? size.title
    : isSizeLarge
    ? size.lg
    : isSizeMedimLarge
    ? size.mlg
    : isSizeExtraLarge
    ? size.xlg
    : size.sm;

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
