import {useEffect, useState} from 'react'
import * as SuggestionService from '../../services/Suggestion.service'
import {getCurrentLocation} from '../../utils/geoLocation.utils'

export const useProfile = () => {
  const [towerLatLong, setTowerLatLong] = useState([])

  const calculateDistance = async (lat1, lon1, lat2, lon2, radius) => {
    if (lat2 == 0 && lon2 == 0) {
      return '----'
    }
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
  const sortByDistance = (array) => {
    return array.sort((a, b) => {
      if (a.distance === '----' && b.distance === '----') {
        return 0; // Both are '----', maintain original order
      }
      if (a.distance === '----') {
        return 1; // '----' comes last
      }
      if (b.distance === '----') {
        return -1; // '----' comes last
      }
      return a.distance - b.distance; // Sort numerically
    });
  };

  const getInitialComboSuggestions = async () => {
    const _towerData = [];
    
    try {
      const res = await getCurrentLocation();
      const tempData = await SuggestionService.GetGeoLocationList();
  
      for (const element of tempData) {
        const dis = await calculateDistance(
          res?.uploadedLatitude,
          res?.uploadedLongitude,
          element?.latitude,
          element?.longitude,
          element?.radius
        );

  
        _towerData.push({
          ...element,
          distance: dis,
        });
      }
      const sortedData = sortByDistance(_towerData);


      setTowerLatLong(sortedData);
    } catch (error) {
      console.error('Error fetching initial combo suggestions:', error);
    }
  };
  

  useEffect(() => {
    async function getAsyncDetails () {
      await getInitialComboSuggestions()
    }
    getAsyncDetails()
  }, [])
  return [towerLatLong]
}
