import React, { useState } from 'react';

export default function useAudit_Activity_Item(checkListData, onDataChange) {
  
  

    const [radioValue, setRadioValue] = useState(checkListData.Answer);
    const [isImageModel1Open, setIsImageModel1Open] = useState(false);
    const [isHistoryModelOpen, setIsHistoryModelOpen] = useState(false);


    const onImageSelected = (index, imageData) => {
        console.log(index, ' - ', imageData);
        switch (index) {
            case 1:
                checkListData.ImagePath1 = imageData;
                break;
            case 2:
                checkListData.ImagePath2 = imageData;
                break;
            case 3:
                checkListData.ImagePath3 = imageData;
                break;
        }

        updateDataOnParent();
    };

    const onRemarksChange = (value) => {
        checkListData.Remarks = value.trim();
        updateDataOnParent();
    };

    const onPMCDescriptionChange = (value) => {
        checkListData.PMCDescription = value.trim();
        updateDataOnParent();
    };

    const onRadioValueChange = (value, value2, value3) => {
        setRadioValue(value);
        checkListData.Answer = value.trim();
        updateDataOnParent();
    };

    const updateDataOnParent = () => {
        if (onDataChange) {
            onDataChange(checkListData);
        } else {
            console.log(onDataChange);
        }
    };

    return [
        radioValue,
        setRadioValue,
        isImageModel1Open,
        setIsImageModel1Open,
        isHistoryModelOpen,
        setIsHistoryModelOpen,
        onImageSelected,
        onRemarksChange,
        onRadioValueChange,
        onPMCDescriptionChange,
    ];
}
