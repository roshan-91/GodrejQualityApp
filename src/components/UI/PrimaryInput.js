import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from "react-native";
import GlobalStyle, { size } from "./../../constants/GlobalStyle.js";
// import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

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
              : GlobalStyle.Colors.Accent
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
            {/* <Ionicons
              name={showPassword ? "eye" : "eye-off"}
              size={24}
              color={GlobalStyle.Colors.white}
            /> */}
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
    paddingVertical: 6,
    borderRadius: 5,
    backgroundColor: "white",
    borderColor: "#bdc3c7",
    marginTop:12,
    shadowColor: GlobalStyle.Colors.Shadow,
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.5,
    shadowRadius: 4, 
    borderWidth:1.2,
    elevation:4
  },
  label: {
    fontSize: size.sm,
    color: GlobalStyle.Colors.DarkGrey,
    marginBottom: 0,
    fontFamily: "open-sans-bold",
  },
  input: {
    borderColor: GlobalStyle.Colors.LightGrey,
    borderBottomWidth: 1.6,
    color: GlobalStyle.Colors.Primary,
    fontFamily: "open-sans-bold",
    padding: 5,
    fontSize: 16,
    width:"100%"
    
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

