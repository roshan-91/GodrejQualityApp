import axios from 'axios';
import Environment from './../constants/Environment';
import { GetData } from './../store/LocalStorage';
import { handleError } from './flashMsg';
import { Alert } from 'react-native';

const opProgress = (progressEvent) => {
    //console.log('REST API Progress : ', progressEvent.loaded);
};

const client = axios.create({
    baseURL: Environment.Backend_URL,
    // onUploadProgress: opProgress,
});

const AxiosRequest = async ({ ...options }) => {
    const onSuccess = (response) => {
        return response;
    };

    const onError = (error) => {
        if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
           handleError("Error", error.response.data.message || "Something went wrong");
            console.log("ERROR at axios: ", JSON.stringify(error.response.data));
        } else if (error.request) {
            // The request was made but no response was received
           handleError("Error", "No response received from server");
            console.log("ERROR at axios: No response received", JSON.stringify(error.request));
        } else {
            // Something happened in setting up the request that triggered an Error
           handleError("Error", error.message);
            console.log("ERROR at axios: ", error.message);
        }
        throw error;
    };

    return client(options).then(onSuccess).catch(onError);
};

export default AxiosRequest;
