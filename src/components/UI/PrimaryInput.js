import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from "react-native";
import GlobalStyle, { neoFontFamily, size } from "./../../constants/GlobalStyle.js";
// import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { colors } from "../../utils/theme.js";
import Ionicons from 'react-native-vector-icons/Ionicons.js'

function PrimaryInput({
  label,
  invalid,
  customStyle,
  textInputConfig,
  disabled = false,
  hideLabel = false,
  multiline = false,
  placeholderTextColor,

  password,
}) {
  const inputStyles = [styles.input];
  const [showPassword, setShowPassword] = useState(false);

  if (textInputConfig && textInputConfig.multiline) {
    inputStyles.push(styles.inputMultiline);
  }

  if (invalid) {
    inputStyles.push(styles.invalidInput);
  }

  return (
    <View style={[styles.inputContainer, customStyle?.container]}>
    {hideLabel === false && (
      <Text
        style={[
          styles.label,
          invalid && styles.invalidLabel,
          customStyle?.label,
        ]}
      >
        {label}
      </Text>
    )}
    <View style={{ flexDirection: "row" }}>
      <TextInput
        selectionColor="#428AF8"
        editable={!disabled}
        style={[
          inputStyles,
          customStyle?.input,
          multiline && { maxHeight: 80 },
        ]}
        placeholderTextColor={
          placeholderTextColor
            ? placeholderTextColor
            : colors.placeholder
        }
        multiline={multiline}
        secureTextEntry={password ? (showPassword ? false : true) : false}
        {...textInputConfig}
      />
      {password && (
        <TouchableOpacity
          style={{ position: "absolute", bottom: 8, right: 0 }}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Ionicons
            name={showPassword ? "eye" : "eye-off"}
            size={24}
            color={colors.black}
          />
        </TouchableOpacity>
      )}
    </View>
  </View>
  );
}

export default PrimaryInput;

const styles = StyleSheet.create({
  inputContainer: {
    paddingHorizontal: 5,
    // paddingVertical: 6,
    borderRadius: 8,

  
   

    marginTop:12,
  
  },
  label: {
    fontSize: size.size_16,
    color: colors.priText,
    paddingLeft:4,
    fontFamily:neoFontFamily.semibold,
    paddingBottom:8
  },
  input: {
  
    color: colors.textGrey,
    fontFamily: neoFontFamily.semibold,
    padding: 4,
    fontSize: 14,
    width:"100%",
    height:48,
    backgroundColor:colors.white,
    borderRadius:8,
    paddingHorizontal:8,
    shadowColor: GlobalStyle.Colors.Shadow,
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.2,
    shadowRadius: 4, 
  
    elevation:4
    
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  invalidLabel: {
    color: GlobalStyle.Colors.Error,
  },
  invalidInput: {
    color: GlobalStyle.Colors.Error,
  },
});

