import {
    StyleSheet,
    Text,
    View,
    SafeAreaView,
    Modal,
    ActivityIndicator,
    Alert,
  } from "react-native";
  import GlobalStyle from "../../constants/GlobalStyle.js";
  import useSubMenu2 from "./useSubMenu2.js";
  import MenuItem from "../../components/UI/MenuItem.js";
  import PrimaryText from "../../components/UI/PrimaryText.js";
import SafeView from "../../components/UI/SafeView.js";
import Header from "../../components/UI/Header.js";
  
  export default function SubMenu2({ route, navigation }) {
    const [menuItems, onMenuPress] = useSubMenu2(route, navigation);
  
    return (
      <SafeView style={styles.root}>
        <Header title={'Q Hour Details'}/>
        <View style={styles.menuItemContainer}>
          {menuItems?.map((menuItem, index) => {
            // for folder structure
  
            const jsxData = (
              <MenuItem
              
                navigation={navigation}
                key={menuItem.Id}
                menuData={menuItem}
                onPressHandler={() =>
                  onMenuPress(menuItem.SubItems, menuItem.Title)
                }
              />
            );
  
            if (!menuItem?.Access) {
              return jsxData;
            }
            if (menuItem.Access.includes(SessionData.Category)) {
              return jsxData;
            }
          })}
        </View>
      </SafeView>
    );
  }
  
  const styles = StyleSheet.create({
    root: {
      flex: 1,
      // marginTop:StatusBar.currentHeight,
    },
    menuItemContainer: {
      paddingTop: 20,
    },
    centeredView: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#EEE",
    },
    modalView: {
      backgroundColor: GlobalStyle.Colors.Primary,
      borderRadius: 20,
      padding: 35,
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    modelText: {
      fontSize: 16,
      marginTop: 20,
      color: GlobalStyle.Colors.Secondary,
      textAlign: "center",
    },
  });
  