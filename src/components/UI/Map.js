import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native'

import {useState, useEffect} from 'react'

import MapView, {Marker, PROVIDER_GOOGLE, Circle} from 'react-native-maps'

import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import GlobalStyle, {fullHeight} from '../../constants/GlobalStyle'
import PrimaryButton from './PrimaryButton'
import {RouteName} from '../../constants/RouteName'

import Geolocation from '@react-native-community/geolocation'
import PrimaryText from './PrimaryText'
import DismissKeyBoard from './DismissKeyboared'
import {requestLocationPermission} from '../../utils/permissions'
import Header from './Header'
import SafeView from './SafeView'
const formatAddressToString = address => {
  if (!address) {
    return ''
  }
  const parts = [
    address.name,
    address.street,
    address.city,
    address.region,
    address.country,
    address.postalCode,
  ].filter(Boolean)
  const formattedAddress = parts.join(', ')
  return formattedAddress
}

const Map = ({navigation, route}) => {
  const [latitude, setLatitude] = useState(null)
  const [longitude, setLongitude] = useState(null)
  const [location, setLocation] = useState(null)
  const [radius, setRadius] = useState(50)
  const [mapKey, setMapKey] = useState(0)
  const [error, setError] = useState('')
  const [address, SetAddress] = useState('')

  const [region, setRegion] = useState({
    latitude: 51.5079145,
    longitude: -0.0899163,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  })

  useEffect(() => {
    getLocation()
  }, [])

  const getLocation = async () => {
    const hasPermission = await requestLocationPermission()

    if (hasPermission) {

      Geolocation.getCurrentPosition(
        position => {
          const {latitude, longitude} = position.coords
          setLatitude(latitude)
          setLongitude(longitude)
          setRegion({
            latitude,
            longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          })
        },
        error => {
          Alert.alert('Error at location', error.message)
        },
      )
    }
  }

  const handleSave = () => {
    if (latitude === null) {
      setError('Please wait while we retrieve your current location...')
      return
    }
    setError('')
    const locData = {
      latitude: latitude,
      longitude: longitude,
      radius: radius,
      location: address,
    }

    navigation.navigate(RouteName.GeoFenceNew, {
      GeoFenceDataData: '',
      currentLocation: locData,
    })
  }

  return (
    <DismissKeyBoard>
      <SafeView style={styles.container}>
        <Header title={'Map Screen'} />
        {latitude && longitude && (
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: latitude,
              longitude: longitude,
              latitudeDelta: 0.015,
              longitudeDelta: 0.0121,
            }}
            mapType='standard'>
            <Marker
              coordinate={{
                latitude: latitude,
                longitude: longitude,
              }}
              style={{width: 20, height: 20}}
            />

            <Circle
              center={{
                latitude: latitude,

                longitude: longitude,
              }}
              radius={radius ? radius : 20}
              fillColor='"rgba(255, 0, 0, 0.2)"' // Customize the fill color as needed
              strokeColor='rgba(255, 0, 0, 0.8)' // Customize the stroke color as needed
            />
          </MapView>
        )}
        <View style={styles.bottomContainer}>
          <View style={styles.coordinateContainer}>
            <PrimaryText>latitude : {latitude} </PrimaryText>
            <PrimaryText>longitude : {longitude} </PrimaryText>
          </View>

          {error && (
            <PrimaryText isSizeExtraSmall isCenter isDanger>
              {error}
            </PrimaryText>
          )}
          <View style={styles.btns}>
            <PrimaryButton
              buttonStyles={styles.btn}
              title='save'
              onPress={handleSave}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.iconContainer} onPress={getLocation}>
          <MaterialIcons
            name={'location-searching'}
            color={GlobalStyle.Colors.DarkGrey}
            size={40}
          />
        </TouchableOpacity>
      </SafeView>
    </DismissKeyBoard>
  )
}

export default Map

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 8,
    right: 16,
    left: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  coordinateContainer: {
    flexDirection: 'row',
    padding: 4,
    justifyContent: 'space-evenly',
    // flex:1,
    alignContent: 'center',
  },
  iconContainer: {
    position: 'absolute',
    bottom: fullHeight * 0.25,
    right: 16,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 4,
  },
  btns: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 20,
  },
  btn: {
    width: '40%',
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    width: '60%',
    alignSelf: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
})
