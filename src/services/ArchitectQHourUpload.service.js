import AxiosRequest from "../utils/axios.utils";
import axios from "axios";
import mime from "mime";
import { getCurrentLocation } from "../utils/geoLocation.utils";



export const UploadArchitectQHour = async (qhourData, SessionData) => {
  const res = await getCurrentLocation(qhourData?.SubmitLat , qhourData?.SubmitLong );  

  let requestBody = JSON.stringify({
    projectId: qhourData.ProjectID,
    projectName: qhourData.ProjectName,
    phaseId: qhourData.PhaseId,
    phaseName: qhourData.PhaseName,
    towerId: qhourData.TowerId,
    towerName: qhourData.TowerName,
    floorId: qhourData.FloorId,
    floorName: qhourData.FloorId + "",
    flatId: qhourData.FlatId,
    flatName: qhourData.FlatNo + "",
    locationId: 1,
    locationName: "Bedroom",
    locationDesc: qhourData.MasterLocation,
    contractorId: qhourData.ContractorId,
    contractorName: qhourData.ContractorName,
    activityId: qhourData.ActivityId,
    activityName: qhourData.ActivityName,
    insertedBy: SessionData.UserId,
    submittedUserLocation: res.draftAddress,
    uploadedUserLocation: res.uploadedUserLocation,
    isInsideGeoFencingArea: qhourData.UserWithinFence == 0 ?false:true,
    submittedLatitude: qhourData.SubmitLat,
    submittedLongitude: qhourData.SubmitLong,
    uploadedLatitude: res.uploadedLatitude,
    uploadedLongitude: res.uploadedLongitude,
    distance: qhourData.Distance,
  });

  let apiResult = await AxiosRequest({
    url: "/Architect/Save",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: requestBody,
  })
    .then(async (response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          "Something Went Wrong (Unable To Communicate With Server)";
        return returnData;
      }
      if (response.data.status === false) {
        returnData.success = false;
        returnData.errorMessage = "Some Error Occurred At Server Side.";
        return returnData;
      }
      returnData.data = response.data.data;
      return returnData;
    })
    .catch((errorDetails) => {
      console.log("Error : ", JSON.stringify(errorDetails));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });

  return await ArchitectQHour_Child(
    qhourData.CheckListData,
    apiResult,
    "insert",
    SessionData.UserId
  );
};

const ArchitectQHour_Child = async (
  CheckListData,
  apiResult,
  operationPerformed,
  userId
) => {
  let masterId = apiResult.data;
  for (let i = 0; i < CheckListData.length; i++) {
    let singleCheckListItem = CheckListData[i];
    let answer = null;
    if (
      singleCheckListItem.Answer.trim().toLowerCase() === "yes" ||
      singleCheckListItem.Answer.trim().toLowerCase() === "pass"
    ) {
      answer = true;
      if (operationPerformed === "reject") {
        operationPerformed = "approve";
      }
    }
    if (
      singleCheckListItem.Answer.trim().toLowerCase() === "no" ||
      singleCheckListItem.Answer.trim().toLowerCase() === "fail"
    ) {
      answer = false;
    }

    const formData = new FormData();
    formData.append("ArchitectId", masterId);
    formData.append("CheckListId", singleCheckListItem.ItemId);
    formData.append("ItemName", singleCheckListItem.ItemName);
    if (answer != null) {
      formData.append("Ans", answer);
    }
    formData.append("Description", singleCheckListItem.Remarks);
    formData.append("PMCDescription", singleCheckListItem.PMCDescription);
    formData.append("GroupId", singleCheckListItem.GroupId);
    formData.append("GroupName", singleCheckListItem.GroupName);
    formData.append("OprationPerformed", operationPerformed);
    formData.append("OprationByUserId", userId);

    if (singleCheckListItem?.ImagePath1?.length > 0) {
      const imageFilePath =
        Platform.OS === "android"
          ? singleCheckListItem.ImagePath1
          : singleCheckListItem.ImagePath1.replace("file://", "");
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf("/") + 1,
        imageFilePath.length
      );

      formData.append("AttachmentFile1", {
        uri: imageFilePath,
        type: mime.getType(imageFilePath), // 'image/jpg',
        name: imageFileName,
      });
    }

    if (singleCheckListItem?.ImagePath2?.length > 0) {
      const imageFilePath =
        Platform.OS === "android"
          ? singleCheckListItem.ImagePath2
          : singleCheckListItem.ImagePath2.replace("file://", "");
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf("/") + 1,
        imageFilePath.length
      );

      formData.append("AttachmentFile2", {
        uri: imageFilePath,
        type: mime.getType(imageFilePath), // 'image/jpg',
        name: imageFileName,
      });
    }

    if (singleCheckListItem?.ImagePath3?.length > 0) {
      const imageFilePath =
        Platform.OS === "android"
          ? singleCheckListItem.ImagePath3
          : singleCheckListItem.ImagePath3.replace("file://", "");
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf("/") + 1,
        imageFilePath.length
      );

      formData.append("AttachmentFile3", {
        uri: imageFilePath,
        type: mime.getType(imageFilePath), // 'image/jpg',
        name: imageFileName,
      });
    }
console.log("SavePMCheckAuditCL==================api call")
    let childApiResult = await AxiosRequest({
      url: "/Architect/SavePMCheckAuditCL",
      method: "POST",
      headers: { "Content-Type": "multipart/form-data" },
      data: formData,
    })
      .then(async (response) => {
        const returnData = {
          success: true,
          errorMessage: "",
          data: {},
        };

        //console.log("Child Api Result : ");
        //console.log(response);

        if (response.status !== 200) {
          //Alert.alert('Error', 'Something Went Wrong At Server Side.');
          returnData.success = false;
          returnData.errorMessage =
            "Something Went Wrong (Unable To Communicate With Server)";
          return returnData;
        }
        if (response.data.status === false) {
          returnData.success = false;
          returnData.errorMessage = "Some Error Occurred At Server Side.";
          return returnData;
        }
        returnData.data = response.data.data;
        return returnData;
      })
      .catch((errorDetails) => {
        console.log("Error : ", JSON.stringify(errorDetails));
        //console.log('Error : ', errorDetails);
        return {
          success: false,
          errorMessage: errorDetails.message,
          data: {},
        };
      });

    //console.log('CHILD SAVE : ', childApiResult);
  }

  // Calling Generate PDF As Per Requirement
  // let generatePDFResult = await AxiosRequest({
  //     url: `/Architect/PMCheckGeneratePDF?ArchitectId=${masterId}`,
  //     method: 'GET',
  // })
  //     .then(async (response) => {
  //         const returnData = {
  //             success: true,
  //             errorMessage: '',
  //             data: {},
  //         };

  //         if (response.status !== 200) {
  //             //Alert.alert('Error', 'Something Went Wrong At Server Side.');
  //             returnData.success = false;
  //             returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
  //             return returnData;
  //         }
  //         if (response.data.status === false) {
  //             returnData.success = false;
  //             returnData.errorMessage = 'Some Error Occurred At Server Side.';
  //             return returnData;
  //         }
  //         returnData.data = response.data.data;
  //         return returnData;
  //     })
  //     .catch((errorDetails) => {
  //         console.log('Error [GENERATE Architect PDF] : ', JSON.stringify(errorDetails));
  //         return {
  //             success: false,
  //             errorMessage: errorDetails.message,
  //             data: {},
  //         };
  // });
  //console.log('GENERATE PDF (', masterId, ') : ', generatePDFResult);

  return apiResult;
};
