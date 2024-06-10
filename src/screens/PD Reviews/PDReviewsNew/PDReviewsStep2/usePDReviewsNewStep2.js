import  { useState, useEffect } from "react";
import { RouteName } from "../../../../constants/RouteName";
import * as PDReviewService from "../../../../services/PDReview.service";
export default function usePDReviewsNewStep2(route, navigation) {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState("");
  const [displayData, setDisplayData] = useState([]);


  const routeParams = route?.params?.item;


  const getInitialComboSuggestions = async () => {
    let tempData = await PDReviewService.getReviewList(routeParams.pdId , routeParams.projectId);
    if (tempData.success) {
      setDisplayData(tempData?.singleReviewItem);
    } else {
      Alert.alert(tempData.errorMessage);
    }
    
  };

  // Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails() {
      await getInitialComboSuggestions();
    }
    getAsyncDetails();
  }, []);

  return [isDataLoading, error, displayData];
}
