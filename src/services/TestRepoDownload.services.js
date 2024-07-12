import AxiosRequest from "../utils/axios.utils";
import { LoadTestRepoMaterial } from "./Suggestion.service";

export const downloadMaterialList = async () => {
 

    return AxiosRequest({
        url: '/TestRepository/Materail',
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
       
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                list: {},
            };

            if (response.status !== 200) {
                //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                return returnData;
            }
            if (response.data.status === false) {
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (No Data Received From Server)';
                return returnData;
            }

            const convertData =(data) =>{
                return data.map(item => ({
                    id: item.id,
                    title: item.material
                }));
            }
        

            returnData.list =convertData( response.data.data);
            
           
             LoadTestRepoMaterial(returnData.list)

            // return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                list: {},
            };
        });
};