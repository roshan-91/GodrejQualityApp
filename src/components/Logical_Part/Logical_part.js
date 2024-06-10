export const stringInputValidator =(val)=>
{
    if (val !=='' && val !== undefined && val !== "undefined" && val !== null){
        return true;
    }else{
        return false;
    }
}