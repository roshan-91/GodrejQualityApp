import {useSelector} from 'react-redux'
import {mobileDbData} from '../../constants/Dashboard.data'

export const useDashboard = (route, navigation) => {
  const SessionData = useSelector(state => state.Session)
  const onPress = itemData => {
    if (itemData?.Path?.length > 1) {
      let typeDetails = 0
      if (itemData?.AdditionalData) {
        typeDetails = itemData.AdditionalData
      }

      navigation.navigate(itemData.Path, {
        type: typeDetails,
        title: itemData.Title,
      })
    }
  }

  return [mobileDbData, SessionData, onPress]
}
