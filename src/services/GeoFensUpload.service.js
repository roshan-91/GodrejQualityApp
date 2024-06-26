import AxiosRequest from "../utils/axios.utils";
import { GetData } from "../store/LocalStorage";

export const addGeoLocation = async (geoFenceData) => {
  const latitude = parseFloat(geoFenceData.Latitude);
  const longitude = parseFloat(geoFenceData.Longitude);
  const sessionData = await GetData("session");

  let requestBody = {
    ProjectId: geoFenceData.ProjectID,
    PhaseId: geoFenceData.PhaseId,
    TowerId: geoFenceData.TowerId,
    Latitude: latitude,
    Longitude: longitude,   
    Radius: geoFenceData.Radius,
    Location:geoFenceData.Location, 
    UserId: sessionData.UserId

  };
  console.log("geeeeee", geoFenceData)

  return AxiosRequest({
    url: `/GeoFencingLocation/AddGeoLocation?ProjectId=${requestBody.ProjectId}&PhaseId=${requestBody.PhaseId}&TowerId=${requestBody.TowerId}&Latitude=${requestBody.Latitude}&Longitude=${requestBody.Longitude}&Location=${requestBody.Location}&Radius=${requestBody.Radius}&UserId=${requestBody.UserId}`,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: requestBody,
  })
    .then((response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        geoFenceData: {},
      };

      if (response.status !== 200) {
        returnData.success = false;
        returnData.errorMessage =
          "Something Went Wrong (Unable To Communicate With Server)";
        return returnData;
      }
      if (response.data.status === false) {
        returnData.success = false;
        returnData.errorMessage =
          "Something Went Wrong (No Data Received From Server)";
        return returnData;
      }

      returnData.geoFenceData = response.data.data;

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        geoFenceData: {},
      };
    });
};
