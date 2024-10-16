import Geolocation from '@react-native-community/geolocation'
import {stringValidator} from './string.utils'
import {requestLocationPermission} from './permissions'
import Geocoder from 'react-native-geocoding'
Geocoder.init('AIzaSyD6tHZRohy-YmfuSL_TuvYpLt33w4THz1M')

import {Alert} from 'react-native'
import {handleError} from './flashMsg'

const calculateDistance = async (lat1, lon1, lat2, lon2, radius) => {
  const R = 6371e3
  const φ1 = lat1 * (Math.PI / 180)
  const φ2 = lat2 * (Math.PI / 180)
  const Δφ = (lat2 - lat1) * (Math.PI / 180)
  const Δλ = (lon2 - lon1) * (Math.PI / 180)
  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  if (distance - radius) {
  }

  const result = distance - radius

  return result < 0 ? 0 : Math.round(result)
}

export const useLocation = async geofenceRegion => {
  await requestLocationPermission()

  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      async position => {
        try {
          const {latitude, longitude} = position.coords

          if (
            !stringValidator(geofenceRegion?.latitude) ||
            !stringValidator(geofenceRegion?.longitude) ||
            !stringValidator(geofenceRegion?.radius)
          ) {
            return resolve({
              currentLat: latitude,
              currentLong: longitude,
              address: 'Tower is not mapped for geo fence.',
              userWithinFence: true,
              distance: 0,
              success: true,
            })
          }

          const distance = await calculateDistance(
            latitude,
            longitude,
            geofenceRegion?.latitude,
            geofenceRegion?.longitude,
            geofenceRegion?.radius,
          )

          resolve({
            currentLat: latitude,
            currentLong: longitude,
            address: '----', // Update this if you use geocoding
            userWithinFence: distance <= geofenceRegion?.radius,
            distance: distance,
            success: true,
          })
        } catch (error) {
          reject(error)
        }
      },
      error => {
        Alert.alert('Error at location', error.message)
        reject(error)
      },
    )
  })
}

export const getCurrentLocation = async (draftLat, draftLong) => {
  await requestLocationPermission()

  try {
    const currentLocation = await new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        info => resolve(info),
        error => reject(error),
      )
    })

    const geocodeResult = await Geocoder.from(
      currentLocation.coords.latitude,
      currentLocation.coords.longitude,
    )
    let draftAddressComp = '---'
    if (draftLat && draftLong) {
      const draftAddress = await Geocoder.from(draftLat, draftLong)
      draftAddressComp =
        draftAddress?.results[0]?.formatted_address || 'Address not found.'
    }

    const addressComponent =
      geocodeResult?.results[0]?.formatted_address || 'Address not found.'

    return {
      uploadedLatitude: currentLocation.coords.latitude,
      uploadedLongitude: currentLocation.coords.longitude,
      uploadedUserLocation: addressComponent,
      draftAddress: draftAddressComp,
    }
  } catch (error) {
    console.error('Error fetching location:', error)
    handleError(
      'Location Unavailable',
      "We're having trouble accessing your location.",
    )

    return {
      uploadedLatitude: 0.0,
      uploadedLongitude: 0.0,
      uploadedUserLocation: '--',
      draftAddress: 'Address not Found',
    }
  }
}
