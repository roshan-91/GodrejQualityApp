import { useEffect, useState } from "react"
import * as SuggestionService from '../../../services/Suggestion.service'

export const useMapScreen = ()=>{
  const [towerLatLong , setTowerLatLong]= useState([])

    const getInitialComboSuggestions = async ()=>{
      const _projectData = []
    setTowerLatLong( await SuggestionService.GetGeoLocationList())

      

        
    }



    useEffect(() => {
        async function getAsyncDetails () {
          await getInitialComboSuggestions()
        
        }
        getAsyncDetails()
      }, [])
    return [ towerLatLong]
}