
import {
  StyleSheet,
  Text,
  View,
 
  FlatList,
  ActivityIndicator,
} from "react-native";
import usePDReviewsNewStep2 from './usePDReviewsNewStep2'
import PDReviewHistorySubItem from '../../../../components/PDReview/PDReviewHistory_subItem';
import GlobalStyle from '../../../../constants/GlobalStyle';
import SafeView from "../../../../components/UI/SafeView";
import Header from "../../../../components/UI/Header";

const PDReviewsNewStep2 = ({ route, navigation }) => {
  const [isDataLoading, error , displayData] = usePDReviewsNewStep2(route, navigation)


  if (isDataLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size={80} color={GlobalStyle.Colors.Accent} />
        <Text style={styles.loaderText}>Loading Data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={{ ...styles.loaderText, color: GlobalStyle.Colors.Error }}>
          Error: {error.toString()}
        </Text>
      </View>
    );
  }
  return (
    <SafeView style={styles.root}>
      <Header title={"PD Review New"}/>
    <View>
      <FlatList
        style={styles.list}
        data={displayData}
        keyExtractor={(item) => item?.reviewId}
        renderItem={({ item, index }) => {
          return (
            <PDReviewHistorySubItem
              // reviewNumber={reviewNumber}
              itemData={item}
              // handleEditPress={()=>handleEditPress(item)}
            />
          );
        }}
      />
    </View>
  </SafeView>
  )
}

export default PDReviewsNewStep2

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingVertical: 20,
  },
  container: {
    paddingHorizontal: 20,
  },
  inputStyles: {
    container: {
      marginTop: 8,
    },
  },
  button: {
    backgroundColor: GlobalStyle.Colors.Accent,
    borderRadius: 3,
    width: "45%",
    alignSelf: "center",
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 2,
  },
  buttonSecondary: {
    backgroundColor: "transparent",
  },
  buttonReject: {
    backgroundColor: "transparent",
    borderColor: GlobalStyle.Colors.Error,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: "open-sans",
    fontSize: 20,
  },
  loader: {
    flex: 1,
    alignContent: "center",
    justifyContent: "center",
  },
  loaderText: {
    alignContent: "center",
    textAlign: "center",
    fontFamily: "open-sans",
    fontSize: 20,
    marginTop: 20,
  },
});