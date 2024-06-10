import { useEffect, useState } from "react";
import Enums from "../../../../constants/Enums";
import * as PDReviewService from "../../../../services/PDReview.service";
import {
  getCurrentMonthNumber,
  getMonthNumber,
  getWeekNumber,
  isTimeDifferenceGreaterThan30Minutes,
} from "../../../../utils/datetime.utils";
import { RouteName } from "../../../../constants/RouteName";
import { Alert } from "react-native";

export default function usePDProjectList(route, navigation) {
  const [pdReviewListData, setPDReviewListData] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState("");
  const [weekNo, setWeekNo] = useState("");
  const [monthNo, setMonthNo] = useState("");
  const [projectId, setProjectId] = useState("");
  const [status, setStatus] = useState(null);

  let listType = route?.params?.type;

  useEffect(() => {
    if (projectId === 0) {
      setStatus(Enums.PDREVIEW_STATUS.NEW_ENTRY);
    } else {
      setStatus(Enums.PDREVIEW_STATUS.OLD_ENTRY);
    }
  }, [projectId]);

  const handleRefresh = async () => {
    setIsDataLoading(true);
    await getPDReviewList();
    setIsDataLoading(false);
  };

  const handleAddReview = (item) => {
    navigation.navigate(RouteName.PDReviewsNew, {
      pdReviewData: item,
      status: status,
    });
  };

  const handlePendingReview = (item) => {
    navigation.navigate(RouteName.PDReviewsNew, {
      pdReviewData: item,
      status: status,
    });
  };

  const handleAddPDReview = (item) => {
  
    navigation.navigate(RouteName.PDReviewsList, {routeData : item , type:1});
  };

  const getPDReviewList = async () => {
    const serverDate = await PDReviewService.GetServerDateForPd();
    const serverTimeMatch = await isTimeDifferenceGreaterThan30Minutes(
      serverDate.serverDate
    );
    // if (serverTimeMatch) {
    //   Alert.alert(
    //     "Time Error",
    //     "The time on your device seems to be mismatched with the server. Please update your date and time settings."
    //   );
    //   return;
    // }
    const weekNoData = await getWeekNumber();
    const monthNo = await getMonthNumber(weekNoData);
    const PDReviewListResult = await PDReviewService.getPDData(monthNo);
    if(PDReviewListResult.success){
      setPDReviewListData(PDReviewListResult?.pdData);

    }else{
      Alert.alert("Error", PDReviewListResult.errorMessage)
    }


    
  };

  // first time data
  useEffect(() => {
    async function getReviewData() {
      setIsDataLoading(true);
      await getPDReviewList();
      setIsDataLoading(false);
    }
    getReviewData();
  }, []);

  return [
    pdReviewListData,
    isDataLoading,
    error,  
    handleRefresh,
    handleAddPDReview   
  ];
}
