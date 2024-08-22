import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import SafeView from '../../../components/UI/SafeView'
import Header from '../../../components/UI/Header'
import PrimaryButton from '../../../components/UI/PrimaryButton'
import MapView, {Marker, PROVIDER_GOOGLE, Circle} from 'react-native-maps'
import Geolocation from '@react-native-community/geolocation'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import GlobalStyle, { size } from '../../../constants/GlobalStyle'
import { fullHeight } from '../../../utils/theme'
import { requestLocationPermission } from '../../../utils/permissions'
import PrimaryText from '../../../components/UI/PrimaryText'
import { useMapScreen } from './useMapScreen'

const MapScreen = ({navigation}) => {
    const [latitude, setLatitude] = useState(null)
    const [longitude, setLongitude] = useState(null)

    const [towerLatLong] = useMapScreen(navigation)
    console.log('====',towerLatLong)





   
    
      const getLocation = async () => {
        const hasPermission = await requestLocationPermission()
    
        if (hasPermission) {
    
          Geolocation.getCurrentPosition(
            position => {
              const {latitude, longitude} = position.coords
      
              setLatitude(latitude)
              setLongitude(longitude)
             
            },
            error => {
              Alert.alert('Error at location', error.message)
            },
          )
        }
      }
      useEffect(() => {
        getLocation()
      }, [])
   
  return (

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
  title="Current Location"
  description="This marker shows where you are currently location."
  style={{ width: 20, height: 20 }}
/>


          <Circle
            center={{
              latitude: latitude,

              longitude: longitude,
            }}
            radius={20}
            fillColor='"rgba(255, 0, 0, 0.2)"' // Customize the fill color as needed
            strokeColor='rgba(255, 0, 0, 0.8)' // Customize the stroke color as needed
          />
        </MapView>
      )}
      <View style={styles.bottomContainer}>
        <View style={styles.coordinateContainer}>
          <PrimaryText>Lat : {latitude} </PrimaryText>
          <PrimaryText>Long : {longitude} </PrimaryText>
        </View>

       
        <View style={styles.btns}>
          <PrimaryButton
            buttonStyles={styles.btn}
            title='Back'
            onPress={()=>navigation.goBack()}
            textStyles={styles.text}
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
 
  )
}

export default MapScreen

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
      padding:4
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
    text:{
        fontSize:size.size_14
    }
  })