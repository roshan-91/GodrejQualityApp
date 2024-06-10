export function remove_duplicate_suggestions(arrayList) {
    // Make Sure Array Item Is Object In This Format {id: 1, ...}
    let returnArray = [];
    for (var i = 0; i < arrayList.length; i++) {
        if (isArrayContainsId(returnArray, arrayList[i].id) === false) {
            returnArray.push(arrayList[i]);
        }
    }
    return returnArray;
}

function isArrayContainsId(arrayList, id) {
    for (var i = 0; i < arrayList.length; i++) {
        if (arrayList[i].id === id) {
            return true;
        }
    }
    return false;
}

export function removeDuplicateObjects(arrayData) {  
   
    
    jsonObject = arrayData.map(JSON.stringify);

    uniqueSet = new Set(jsonObject);
    uniqueArray = Array.from(uniqueSet).map(JSON.parse);

    return uniqueArray;
}


export const removeDuplicateEntityName = (suggestionData)=>{
    let uniqueEntities = {};
    let filteredData = suggestionData.filter((obj) => {
      if (uniqueEntities[obj.entityId]) {
        return false;
      }
  
      uniqueEntities[obj.entityId] = true;
      return true;
    });
  
    let extractedData = filteredData.map((obj) => {
      return {
        id: obj.entityId,
        title: obj.entityName,
      };
    });
    return extractedData
}