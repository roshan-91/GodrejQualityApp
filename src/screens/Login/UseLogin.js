import {Alert, BackHandler, Linking} from 'react-native';
import React, {useState, useEffect} from 'react';
import {StackActions, NavigationActions} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {useSelector} from 'react-redux';

import {sessionActions} from './../../store/session.store';
import * as LocalStorage from './../../store/LocalStorage';
import Enums from '../../constants/Enums';
import {GPLLogin, Login} from './../../services/authentication.service';
import {
  validateEmail,
  validateGplEmail,
  validatePassword,
} from '../../utils/validator';
import {handleError} from '../../utils/flashMsg';
import {RouteName} from '../../constants/RouteName';
import PublicClientApplication from 'react-native-msal';
import {msalConfig} from '../../../msalConfig';

export default function useLogin(navigation) {
  const [gpl, setGpl] = useState(true);
  const [formValues, setFormValues] = useState({
    emailAddress: {
      value: '',
      isValid: true,
    },
    password: {
      value: '',
      isValid: true,
    },
    gplemailAddress: {
      value: '',
      isValid: true,
    },
    gplpassword: {
      value: '',
      isValid: true,
    },
  });
  const [errorValues, setErrorValues] = useState({
    emailAddress: {
      value: '',
      isValid: true,
    },
    password: {
      value: '',
      isValid: true,
    },
    gplemailAddress: {
      value: '',
      isValid: true,
    },
    gplpassword: {
      value: '',
      isValid: true,
    },
  });

  const SessionData = useSelector(state => state.Session);
  const [isLogging, setIsLogging] = useState(false);
  const dispatch = useDispatch();

  const handlePlayBook = () => {
    // navigation.navigate(RouteName.ViewSop)
    navigation.navigate(RouteName.App, {screen: RouteName.ViewSop});
  };

  function inputChangedHandler(inputIdentifier, enteredValue) {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: enteredValue.trim(),
          isValid: true,
        },
      };
    });

    setErrorValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value:
            inputIdentifier === 'password'
              ? validatePassword(enteredValue.trim())
              : inputIdentifier === 'gplpassword'
              ? validatePassword(enteredValue.trim())
              : inputIdentifier === 'emailAddress'
              ? validateEmail(enteredValue.trim())
              : inputIdentifier === 'gplemailAddress'
              ? validateGplEmail(enteredValue.trim())
              : null, // Handle other cases if needed
          isValid: true,
        },
      };
    });
  }

  const onLoginPress = async () => {
    const emailAddressIsValid = validateEmail(
      formValues?.emailAddress?.value.trim(),
    );

    const passwordIsValid = validatePassword(
      formValues?.password?.value.trim(),
    );

    if (emailAddressIsValid === null && passwordIsValid === null) {
      setIsLogging(true);

      //  API Call For Authentication
      Login(formValues.emailAddress.value, formValues.password.value)
        .then(async loginResponse => {
          if (loginResponse.success === false) {
            handleError('Login Failed', loginResponse.errorMessage);

            return;
          }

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
          const storageResult = await LocalStorage.StoreData('session', {
            ...sessionData,
            IsLoggedIn: true,
          });

          navigation.dispatch(StackActions.replace(RouteName.App));
        })
        .catch(error => {
          console.log(error);
          handleError('Login Failed', error);
        })
        .finally(() => {
          setIsLogging(false);
        });
    } else {
      setFormValues(curInputs => {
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

  const onGplLoginPress = async () => {
    const emailAddressIsValid = validateGplEmail(
      formValues?.gplemailAddress?.value.trim(),
    );

    const passwordIsValid = validatePassword(
      formValues?.gplpassword?.value.trim(),
    );

    if (emailAddressIsValid === null && passwordIsValid === null) {
      setIsLogging(true);

      //  API Call For Authentication
      GPLLogin(formValues.gplemailAddress.value, formValues.gplpassword.value)
        .then(async loginResponse => {
          if (loginResponse.success === false) {
            handleError('Login Failed', loginResponse.errorMessage);

            return;
          }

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
          const storageResult = await LocalStorage.StoreData('session', {
            ...sessionData,
            IsLoggedIn: true,
          });

          navigation.dispatch(StackActions.replace(RouteName.App));
        })
        .catch(error => {
          console.log(error);
          handleError('Login Failed', error);
        })
        .finally(() => {
          setIsLogging(false);
        });
    } else {
      setFormValues(curInputs => {
        return {
          emailAddress: {
            value: curInputs.gplemailAddress.value.trim(),
            isValid: emailAddressIsValid,
          },
          password: {
            value: curInputs.gplpassword.value.trim(),
            isValid: passwordIsValid,
          },
        };
      });

      setErrorValues(() => {
        return {
          gplemailAddress: {
            value: emailAddressIsValid,
            isValid: true,
          },
          gplpassword: {
            value: passwordIsValid,
            isValid: true,
          },
        };
      });
    }
  };

  const onGplForgotPasswordPress = () => {
    Linking.openURL('Https://passwordreset.microsoftonline.com');
  };

  const setSessionDataToRedux = sessionData => {
    dispatch(sessionActions.Login(sessionData));
  };

  const onForgotPasswordPress = () => {
    //Alert.alert('Forgot Password.');
    Linking.openURL(
      'https://quality.godrejproperties.com:8092/forgot-password',
    );
  };

  const onResetPasswordPress = () => {
    //Alert.alert('Forgot Password.');
    Linking.openURL('https://quality.godrejproperties.com:8092/reset-password');
  };

  const handleBackButton = () => {
    const stackLenght = navigation.getState().routes.length;
    if (stackLenght > 1) {
      return false;
    }
    Alert.alert(
      'Exit App',
      'Exiting the application?',
      [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => BackHandler.exitApp(),
        },
      ],
      {
        cancelable: false,
      },
    );
    return true;
  };

  const PCA = new PublicClientApplication(msalConfig);

  const micorsoftLogin = async () => {
    let scopes = ['email'];
    let params = {scopes};

    try {
      let result = await PCA.acquireToken(params);
      console.log('SSO Result ==> ', result.account.username);
    } catch (error) {
      console.error('Error acquiring token:', error);
    }
  };

  const logout = async () => {
    try {
      PCA.signOut;
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackButton);

    async function getLocalStorageSession() {
      const sessionData = await LocalStorage.GetData('session');

      if (sessionData?.IsLoggedIn === true) {
        setSessionDataToRedux(sessionData);
        navigation.dispatch(
          StackActions.replace('Menu', {alreadyLoggedIn: true}),
        );
      }
    }

    getLocalStorageSession();

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
    };
  }, []);

  useEffect(() => {
    const data = async () => {
      let clientID = 'c5ef4fec-a4aa-48d9-a652-050720e5d61d';
      let tenantID = 'bfa3dfb0-91d5-4bf7-9a0c-fbf6ff337187';
      let config = {
        auth: {
          clientId: clientID,
          authority: `https://login.microsoftonline.com/${tenantID}/v2.0`,
        },
      };

      try {
        await PCA.init();
      } catch (error) {
        console.error('Error initializing the pca, check your config.', error);
      }
    };
    data();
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
    onGplForgotPasswordPress,
    handlePlayBook,
    micorsoftLogin,
    logout,
  ];
}
