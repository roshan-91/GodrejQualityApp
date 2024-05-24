import { Alert, BackHandler, Linking } from "react-native";
import React, { useState, useEffect } from "react";
import { StackActions, NavigationActions } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";

import { sessionActions } from "../../store/session.store";
import * as LocalStorage from "../../store/LocalStorage";
import Enums from "../../constants/Enums";
import { GplLogin, Login } from "../../services/authentication.service";
import { validateEmail, validateGplEmail, validatePassword } from "../../utils/validator";
import { handleError } from "../../utils/flashMsg";
import { RouteName } from "../../constants/RouteName";

export default function UseLogin(navigation) {
  const [gpl, setGpl] = useState(true);
  const [formValues, setFormValues] = useState({
    emailAddress: {
      value: "",
      isValid: true,
    },
    password: {
      value: "",
      isValid: true,
    },
    gplemailAddress: {
      value: "",
      isValid: true,
    },
    gplpassword: {
      value: "",
      isValid: true,
    },
  });
  const [errorValues, setErrorValues] = useState({
    emailAddress: {
      value: "",
      isValid: true,
    },
    password: {
      value: "",
      isValid: true,
    },
    gplemailAddress: {
      value: "",
      isValid: true,
    },
    gplpassword: {
      value: "",
      isValid: true,
    },
  });

  const SessionData = useSelector((state) => state.Session);
  const [isLogging, setIsLogging] = useState(false);
  const dispatch = useDispatch();

  function inputChangedHandler(inputIdentifier, enteredValue) {
    setFormValues((curInputs) => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: enteredValue.trim(),
          isValid: true,
        },
      };
    });
  
    setErrorValues((curInputs) => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value:
            inputIdentifier === "password"
              ? validatePassword(enteredValue.trim())
              : inputIdentifier === "gplpassword"
              ? validatePassword(enteredValue.trim())
              : inputIdentifier === "emailAddress"
              ? validateEmail(enteredValue.trim())
              : inputIdentifier === "gplemailAddress"
              ? validateGplEmail(enteredValue.trim())
              : null, // Handle other cases if needed
          isValid: true,
        },
      };
    });
  }
  
  
  const onLoginPress = async () => {
    const emailAddressIsValid = validateEmail(
      formValues?.emailAddress?.value.trim()
    );

    const passwordIsValid = validatePassword(formValues?.password?.value.trim());

    if (emailAddressIsValid === null && passwordIsValid === null) {
      setIsLogging(true);

      //  API Call For Authentication
      Login(formValues.emailAddress.value, formValues.password.value)
        .then(async (loginResponse) => {
          if (loginResponse.success === false) {
            Alert.alert("Login Failed", loginResponse.errorMessage);

            return;
          }
          console.log("user rea", loginResponse);

          //  Artificial Delay
          //await new Promise((resolve) => setTimeout(resolve, 1000));

          //  Logging User In
          let sessionData = {
            EmailAddress: loginResponse.userData.EmailId,
            UserName: loginResponse.userData.UserName,
            Category: loginResponse.userData.UserCategory,
            AccessToken: loginResponse.userData.AccessToken,
            UserId: loginResponse.userData.UserId,
            LastLogOn: loginResponse.userData.LastLogOn,
            UserRole: loginResponse.userData.UserRole,
          };
          if (SessionData.Category === 3) {
            SessionData.Category = 2;
          }
          setSessionDataToRedux(sessionData);

          //  Store In Local Storage
          const storageResult = await LocalStorage.StoreData("session", {
            ...sessionData,
            IsLoggedIn: true,
          });

          navigation.dispatch(
            StackActions.replace(RouteName.App, { alreadyLoggedIn: false })
          );
        })
        .catch((error) => {
          console.log(error);
          Alert.alert("Login Failed", error);
        })
        .finally(() => {
          setIsLogging(false);
        });
    } else {
      setFormValues((curInputs) => {
        return {
          emailAddress: {
            value: curInputs.emailAddress.value.trim(),
            isValid: emailAddressIsValid,
          },
          password: {
            value: curInputs.password.value.trim(),
            isValid: passwordIsValid,
          },
        };
      });

      setErrorValues(() => {
        return {
          emailAddress: {
            value: emailAddressIsValid,
            isValid: true,
          },
          password: {
            value: passwordIsValid,
            isValid: true,
          },
        };
      });
    }
  };

  const onGplLoginPress  = async ()=>{
    const emailAddressIsValid = validateGplEmail(
      formValues?.gplemailAddress?.value.trim()
    );

    const passwordIsValid = validatePassword(formValues?.gplpassword?.value.trim());

    if (emailAddressIsValid === null && passwordIsValid === null) {
      setIsLogging(true);
      console.log(formValues.gplemailAddress.value , formValues.gplpassword.value)

      
      const res =  await GplLogin(formValues?.gplemailAddress?.value , formValues?.gplpassword?.value)
      if(res){
  
          setIsLogging(true);
          let email = `${formValues?.gplemailAddress?.value}@godrejproperties.com`;
    
          //  API Call For Authentication
          Login(email ,'')
            .then(async (loginResponse) => {
              if (loginResponse.success === false) {
                Alert.alert("Login Failed", loginResponse.errorMessage);
    
                return;
              }
              console.log("user rea", loginResponse);
    
              //  Artificial Delay
              //await new Promise((resolve) => setTimeout(resolve, 1000));
    
              //  Logging User In
              let sessionData = {
                EmailAddress: loginResponse.userData.EmailId,
                UserName: loginResponse.userData.UserName,
                Category: loginResponse.userData.UserCategory,
                AccessToken: loginResponse.userData.AccessToken,
                UserId: loginResponse.userData.UserId,
                LastLogOn: loginResponse.userData.LastLogOn,
                UserRole: loginResponse.userData.UserRole,
              };
              if (SessionData.Category === 3) {
                SessionData.Category = 2;
              }
              setSessionDataToRedux(sessionData);
    
              //  Store In Local Storage
              const storageResult = await LocalStorage.StoreData("session", {
                ...sessionData,
                IsLoggedIn: true,
              });
    
              navigation.dispatch(
                StackActions.replace("Menu", { alreadyLoggedIn: false })
              );
            })
            .catch((error) => {
              handleError("Error", "Login failed")
          
              // Alert.alert("Login Failed", error);
            })
            .finally(() => {
              setIsLogging(false);
            });
            return
        }
        setIsLogging(false)

       
      
   
     
    } else {
  
      setFormValues((curInputs) => {
        return {
          gplemailAddress: {
            value: curInputs.gplemailAddress.value.trim(),
            isValid: emailAddressIsValid,
          },
          gplpassword: {
            value: curInputs.gplpassword.value.trim(),
            isValid: passwordIsValid,
          },
        };
      });

      setErrorValues(() => {
        return {
          emailAddress: {
            value: emailAddressIsValid,
            isValid: true,
          },
          password: {
            value: passwordIsValid,
            isValid: true,
          },
        };
      });
    }
   
  
  }

  const onGplForgotPasswordPress = ()=>{
    Linking.openURL(
     "Https://passwordreset.microsoftonline.com"
    );
    
  }

  const setSessionDataToRedux = (sessionData) => {
    dispatch(sessionActions.Login(sessionData));
  };

  const onForgotPasswordPress = () => {
    //Alert.alert('Forgot Password.');
    Linking.openURL(
      "https://quality.godrejproperties.com:8092/forgot-password"
    );
  };

  const onResetPasswordPress = () => {
    //Alert.alert('Forgot Password.');
    Linking.openURL("https://quality.godrejproperties.com:8092/reset-password");
  };

  const handleBackButton = () => {
    const stackLength = navigation.getState().routes.length;
    if (stackLength > 1) {
      return false;
    }
    Alert.alert(
      "Exit App",
      "Exiting the application?",
      [
        {
          text: "Cancel",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        {
          text: "OK",
          onPress: () => BackHandler.exitApp(),
        },
      ],
      {
        cancelable: false,
      }
    );
    return true;
  };

  useEffect(() => {
    BackHandler.addEventListener("hardwareBackPress", handleBackButton);

    
  

    return () => {
      BackHandler.removeEventListener("hardwareBackPress", handleBackButton);
    };
  }, []);

  return [
    onLoginPress,
    onForgotPasswordPress,
    inputChangedHandler,
    formValues,
    isLogging,
    onResetPasswordPress,
    errorValues,
    gpl,
    setGpl,
    onGplLoginPress,
    onGplForgotPasswordPress
  ];
}
