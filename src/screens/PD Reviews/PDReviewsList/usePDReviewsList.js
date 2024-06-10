import { useEffect, useState } from "react";
import Enums from "../../../constants/Enums";
import * as PDReviewService from "../../../services/PDReview.service";
import {
  getCurrentMonthNumber,
  getMonthNumber,
  getWeekNumber,
  isTimeDifferenceGreaterThan30Minutes,
} from "../../../utils/datetime.utils";
import { RouteName } from "../../../constants/RouteName";
import { Alert } from "react-native";

export default function usePDReviewsList(route, navigation) {
  const [pdReviewListData, setPDReviewListData] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState("");
  const [weekNo, setWeekNo] = useState("");
  const [monthNo, setMonthNo] = useState("");
  const [projectId, setProjectId] = useState("");
  const [status, setStatus] = useState(null);

  let listType = route?.params?.type;
  let routeData = route?.params?.routeData;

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

  const handleAddPending = (item) => {
    navigation.navigate(RouteName.PDReviewsNew, {
      pdReviewData: item,
      status: status,
    });
  };

  const handleHistory = (item) => {
    navigation.navigate(RouteName.PDReviewsNew_Step2, (itemData = { item }));
  };

  const getPDReviewList = async () => {
    const serverDate = await PDReviewService.GetServerDateForPd();
    const serverTimeMatch = await isTimeDifferenceGreaterThan30Minutes(
      serverDate.serverDate
    );
    if (serverTimeMatch) {
      Alert.alert(
        "Time Error",
        "The time on your device seems to be mismatched with the server. Please update your date and time settings."
      );
      return;
    }

    if (listType === Enums.PDREVIEW_LIST_TYPE.NEW_ENTRY) {
      const weekNoData = await getWeekNumber();
      setWeekNo(weekNoData);
      const monthNo = await getMonthNumber(weekNoData);
      setMonthNo(monthNo);
      const PDReviewListResult = await PDReviewService.getReviewListData(
        routeData.pdId,
        routeData.projectId
      );

      // setProjectId(PDReviewListResult?.pdData?.projectId);
      setPDReviewListData(PDReviewListResult?.pdData);
    }
    //pending

    if (listType === Enums.PDREVIEW_LIST_TYPE.PENDING_PDREVIEW) {
      const monthNo = await getMonthNumber(weekNoData);
      setMonthNo(monthNo);
      // const getList = await PDReviewService.getPDReviewList();
      // const pds = getList?.pdReviewList[0]?.pdId;
      const weekNoData = await getWeekNumber();
      let isFirstReview = false;
      if (weekNoData === 1) {
        isFirstReview = true;
      }
      const month = getCurrentMonthNumber();
      const PDReviewListResults = await PDReviewService.getPDData(monthNo);

      const PDReviewListResult = await PDReviewService.getPendingPDReviewList(
        PDReviewListResults.pdData[0].pdId,
        weekNoData,
        month,
        isFirstReview
      );

      if (PDReviewListResult.success) {
        setPDReviewListData(PDReviewListResult?.pdReviewList);
      } else {
        Alert.alert(PDReviewListResult?.errorMessage);
      }
      // setProjectId(PDReviewListResult?.projectId);
    }
    //history
    if (listType == Enums.PDREVIEW_LIST_TYPE.PDREVIEW_HISTORY) {

      const weekNoData = await getWeekNumber();
      const monthNo = await getMonthNumber(weekNoData);
      const PDReviewListResult = await PDReviewService.getPDData(monthNo);
      if(PDReviewListResult.success){
        setPDReviewListData(PDReviewListResult?.pdData);
  
      }else{
        Alert.alert("Error", PDReviewListResult.errorMessage)
      }
    //   const PDReviewListResult = await PDReviewService.getPDReviewList();

    //   if (PDReviewListResult.success) {
    //     setPDReviewListData(PDReviewListResult?.pdReviewList);
    //   } else {
    //     Alert.alert(PDReviewListResult?.errorMessage);
    //   }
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
    weekNo,
    monthNo,
    listType,
    handleRefresh,
    handleAddReview,
    handlePendingReview,
    handleHistory,
    handleAddPending,
  ];
}
