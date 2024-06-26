import axios from 'axios';
import Environment from './../constants/Environment';
import { GetData } from './../store/LocalStorage';
import { handleError } from './flashMsg';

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
        handleError("Error Axios" , error.message)
      
        console.log("ERROR at axios : "+ JSON.stringify(error));
        throw error;
    };

    return client(options).then(onSuccess).catch(onError);
};

export default AxiosRequest;
