import { useSelector } from "react-redux"
import * as AsyncStorage from '../store/LocalStorage'
import { AsyncStorageKeyName } from "../constants/RouteName"


export async function GetCount  (functionName ) {
let data =await AsyncStorage.GetData(AsyncStorageKeyName.pending)
let rejectedData = await AsyncStorage.GetData(AsyncStorageKeyName.rejected)


  

    


    switch (functionName) {
    
  
      case 'SnaggingPendingCount': 
        return data?.snagPending
      case 'SnaggingRejectedCount':
        return rejectedData?.snagReject
      case 'SnaggingPendingInspectionCount':
        return  data?.snagPending
      case 'NCPendingInspectionCount':
        return data?.ncPending
      case 'NCPendingCount':
        return data?.ncPending
      case 'NCPendingQAApproveCount':
        return data?.ncPending
      case 'NCRejectedCount':
        return rejectedData?.ncReject
      case 'PmcheckFailedPendingInspectionCount':
        return data?.qhourPending
      case 'PmcheckFailedPendingCount':
        return data?.qhourPending
      case 'PmcheckFailedRejectedCount':
        return rejectedData?.qhourReject
      case 'WIRRejectedCount':
        return rejectedData?.wirReject
      case 'WIRPendingInspectionCount':
        return data?.wirPending
      case 'WIRPendingQAApproveCount':
        return data.wirPending
     
       
   
  
  
      default:
        return 0
    }
  }