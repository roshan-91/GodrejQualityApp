import {PermissionsAndroid, Alert, Platform, Linking} from 'react-native';
import {handleError} from './flashMsg';

export const requestCameraPermission = async () => {
  if (Platform.OS !== 'android') {
    return true; // iOS does not need this permission request, assume permission is granted
  }
  try {
    let granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'Godrej Quality App Camera Permission',
        message:
          'Godrej Quality App needs access to your camera so you can take awesome pictures.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );

    while (granted !== PermissionsAndroid.RESULTS.GRANTED) {
      if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        handleError(
          'Error',
          'Camera permission is required. Please enable it from settings.',
        );
        return false;
      }

      granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Godrej Quality App Camera Permission',
          message:
            'Godrej Quality App needs access to your camera so you can take awesome pictures.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );

      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert(
          'Permission Denied',
          'Camera permission is required to use this feature',
        );
      }
    }
    return true;
  } catch (err) {
    handleError('Error', err.toString());

    return false;
  }
};

export const requestLocationPermission = async () => {
  if (Platform.OS !== 'android') {
    return true;
  }

  try {
    let granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'App Location Permission',
        message:
          'The app needs access to your location to provide location-based services.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );

    while (granted !== PermissionsAndroid.RESULTS.GRANTED) {
      if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        handleError(
          'Error',
          'Location permission is required. Please enable it from settings.',
        );
        return false;
      }

      granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'App Location Permission',
          message:
            'The app needs access to your location to provide location-based services.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );

      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert(
          'Permission Denied',
          'Location permission is required to use this feature',
        );
      }
    }
    return true;
  } catch (err) {
    handleError('Error', err.toString());
    return false;
  }
};

export const requestAudioPermission = async () => {
  // Check if the platform is Android
  if (Platform.OS !== 'android') {
    return true;
  }

  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      {
        title: 'App Audio Recording Permission',
        message: 'The app needs access to Audio Recording.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );

    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      handleError(
        'Permission Error',
        'Audio recording permission is required. Please enable it from settings.',
      );
      return false;
    } else {
      Alert.alert(
        'Permission Denied',
        'Audio recording permission is required to use this feature.',
      );
      return false;
    }
  } catch (err) {
    handleError('Error', err.toString());
    return false;
  }
};

export const requestStoragePermission = async () => {
  if (Platform.OS !== 'android') return true;

  const permission =
    Platform.Version >= 33
      ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
      : PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE;

  try {
    const granted = await PermissionsAndroid.request(permission, {
      title: 'Storage Permission',
      message: 'App needs access to your storage to download files.',
      buttonPositive: 'OK',
      buttonNegative: 'Cancel',
    });

    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      Alert.alert(
        'Permission Blocked',
        'Storage permission was blocked. Please enable it from settings.',
        [{text: 'Open Settings', onPress: () => Linking.openSettings()}],
      );
    } else {
      Alert.alert(
        'Permission Denied',
        'Cannot proceed without storage permission.',
      );
    }

    return false;
  } catch (err) {
    console.warn('Permission error:', err);
    return false;
  }
};
