import axios from 'axios';
import Environment from './../constants/Environment';
import { GetData } from './../store/LocalStorage';
import { handleError } from './flashMsg';

const opProgress = (progressEvent) => {
    //console.log('REST API Progress : ', progressEvent.loaded);
};

const client = axios.create({
    baseURL: Environment.Backend_URL,
    onUploadProgress: opProgress,
});

const AxiosRequest = async ({ ...options }) => {
    const sessionData = await GetData('session');
    
    if(sessionData?.AccessToken !== undefined)
    {
        client.defaults.headers.common.Authorization = `Bearer ${sessionData?.AccessToken}`;
    }

    const onSuccess = (response) => {
        //console.log(response);
        return response;
    };

    const onError = (error) => {
        handleError("Error Axios" , "Unble to enter data in db.")
      
        console.log("ERROR at axios : "+ JSON.stringify(error));
        throw error;
    };

    return client(options).then(onSuccess).catch(onError);
};

export default AxiosRequest;
