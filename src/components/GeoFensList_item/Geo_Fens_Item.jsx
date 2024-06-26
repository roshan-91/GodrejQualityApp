import {
  StyleSheet,
  Text,
  View,
  TouchableHighlight,
  Alert,
} from "react-native";

import React, { useState } from "react";
import GlobalStyle, { neoFontFamily } from "../../constants/GlobalStyle";
import * as StringHelper from "./../../utils/string.utils";
import PrimaryButton from "../UI/PrimaryButton";
import PrimaryText from "../UI/PrimaryText";
import { colors } from "../../utils/theme";

const Geo_Fens_Item = ({ itemData , handleDelete, handleEdit }) => {
  const [detailsVisibility, setDetailsVisibility] = useState(false);
  const toggleVisibility = () => {
    setDetailsVisibility((currData) => {
      return !currData;
    });
  };

  let buttonGroup = (
    <View style={{ ...styles.body, borderBottomWidth: 0 }}>
      <PrimaryButton
        title="Delete"
        buttonStyles={styles.buttonDelete}
        textStyles={styles.buttonTextDelete}
        onPress={handleDelete}
      />
      <PrimaryButton
        title="Edit"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={handleEdit}
      />
    </View>
  );
  return (
    <View style={styles.root}>
      <TouchableHighlight
        style={{ ...styles.header ,  backgroundColor: colors.draft }}
        onPress={toggleVisibility}
        
      >
            <View style={styles.card}>
          <View>  
            <PrimaryText isSemiBold  paddingBottom={4}>
         
              {StringHelper.GetMinifiedString(itemData.ProjectName, 15)}
            </PrimaryText >
            <PrimaryText isSemiBold  paddingBottom={2}>{StringHelper.GetMinifiedString(itemData.PhaseName, 18)}</PrimaryText>

            
          </View>
          <View>
            <PrimaryText isSemiBold  paddingBottom={4}>
              ID : {itemData.Id}
            </PrimaryText>
            <PrimaryText isSemiBold  paddingBottom={2}> {StringHelper.GetMinifiedString(itemData.TowerName, 16)}</PrimaryText>
          </View>
          </View>
      </TouchableHighlight>
      {detailsVisibility && (
        <TouchableHighlight style={{backgroundColor:colors.white}}>
          <>
            <View style={styles.body}>
              <PrimaryText>Latitude : {itemData.Latitude}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText>Longitude : {itemData.Longitude}</PrimaryText>
            </View>
            <View style={styles.body}>
              <PrimaryText>Radius : {itemData.Radius}</PrimaryText>
            </View>
            <View style={styles.btnContainer}>
             {buttonGroup}
            </View>
          </>
        </TouchableHighlight>
      )}
    </View>
  );
};

export default Geo_Fens_Item;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: 'space-between',
    borderRadius: 4,
  },

  headerTextSecondary: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: 'open-sans-bold',
    fontSize: 16,
  },
  body: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderColor: '#CDCDCD',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bodyText: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: 'open-sans',
    fontSize: 16,
  },
  bodyTextBold: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: 'open-sans-bold',
    fontSize: 16,
  },
  button: {
    // backgroundColor: GlobalStyle.Colors.Accent,
    borderRadius: 4,
    width: '48%',
    alignSelf: 'center',

    paddingVertical: 8,

    marginVertical: 4,
    
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: 16,
  },
  buttonDelete: {
    backgroundColor: 'transparent',
    borderRadius: 8,
    width: '48%',
    alignSelf: 'center',
    borderColor: GlobalStyle.Colors.Error,
    borderWidth: 1.2,
    paddingVertical: 8,
    marginVertical: 4,
  },
  buttonTextDelete: {
    color: GlobalStyle.Colors.Error,
    fontFamily: 'open-sans',
    fontSize: 16,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderRadius: 3,
    width: '48%',
    alignSelf: 'center',
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 1.5,
    padding: 3,
  },
  buttonTextSecondary: {
    color: GlobalStyle.Colors.Accent,
    fontFamily: 'open-sans',
    fontSize: 20,
  },
  onlineStatusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  onlineIndicator: {
    minHeight: 20,
    minWidth: 20,
    borderRadius: 20,
  },
  card: {
    flexDirection: 'row',
    justifyContent:"space-between"
  },
  radio: {
    height: 12,
    width: 12,
    borderWidth: 0.2,
    position: 'absolute',
    top: 0,
    right: 0,
    borderRadius: 18,
  },
});
