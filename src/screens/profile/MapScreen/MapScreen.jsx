import {StyleSheet, Text, TouchableOpacity, View, Image, Alert} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import MapView, {Marker} from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import GlobalStyle, {size} from '../../../constants/GlobalStyle';
import {fullHeight} from '../../../utils/theme';
import {requestLocationPermission} from '../../../utils/permissions';
import PrimaryText from '../../../components/UI/PrimaryText';
import {useMapScreen} from './useMapScreen';

const MapScreen = ({navigation}) => {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);

  const [towerLatLong] = useMapScreen(navigation);
  const mapRef = useRef(null);

  const getLocation = async () => {
    const hasPermission = await requestLocationPermission();

    if (hasPermission) {
      Geolocation.getCurrentPosition(
        position => {
          const {latitude, longitude} = position.coords;

          setLatitude(latitude);
          setLongitude(longitude);

          if (mapRef.current) {
            mapRef.current.animateToRegion({
              latitude,
              longitude,
              latitudeDelta: 0.012,
              longitudeDelta: 0.0120,
            });
          }
        },
        error => {
          Alert.alert('Error at location', error.message);
        },
      );
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <SafeView style={styles.container}>
      <Header title={"Map Screen"}/>

      {latitude && longitude && (
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={{
            latitude: latitude,
            longitude: longitude,
            latitudeDelta: 0.012,
            longitudeDelta: 0.0120,
          }}
          mapType="standard">
          <Marker
            coordinate={{
              latitude: latitude,
              longitude: longitude,
            }}
            title="Current Location"
            description="This marker shows where you are currently located.">
            <View style={styles.customMarker}>
              <Image
                source={require('../../../assets/images/usercurrent.png')}
                style={styles.markerImage}
                resizeMode="contain"
              />
            </View>
          </Marker>

          {towerLatLong?.map((item, index) => {
            if (item.latitude !== 0 && item.longitude !== 0) {
              return (
                <Marker
                  key={index}
                  coordinate={{
                    latitude: item.latitude,
                    longitude: item.longitude,
                  }}
                  title={item.projectName}
                  description={`${item.phaseName}, ${item.towerName}`}>
                  <View style={styles.customMarker}>
                    <Image
                      source={require('../../../assets/images/pin.png')}
                      style={styles.markerImage}
                      resizeMode="contain"
                    />
                  </View>
                </Marker>
              );
            }
            return null; 
          })}
        </MapView>
      )}

      <TouchableOpacity style={styles.iconContainer} onPress={getLocation}>
        <MaterialIcons
          name={'location-searching'}
          color={GlobalStyle.Colors.DarkGrey}
          size={24}
        />
      </TouchableOpacity>
    </SafeView>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: fullHeight * 0.4,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  iconContainer: {
    position: 'absolute',
    bottom: fullHeight * 0.12,
    right: 16,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 4,
  },
  customMarker: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
  },
  markerImage: {
    width: '100%',
    height: '100%',
  },
});
