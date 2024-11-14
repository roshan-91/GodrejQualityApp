import {useEffect, useState} from 'react'
import * as SqliteHelper from '../../../utils/sqlite.utils'
import Enums from '../../../constants/Enums'

export default function useWIRQualityList () {
  let activitiesData = [
    {id: 1, title: 'Chemical Re-Baring'},
    {id: 2, title: 'PRECAST CONCRETE ERECTION - POST CHECK'},
    {id: 3, title: 'No Checklist'},
    {id: 4, title: 'EXTERNAL PLASTERING - PRE CHECKS'},
    {id: 5, title: 'ALUMINIUM WINDOW WORKS - POST-CHECKS'},
    {id: 6, title: 'EPOXY FLOORING - PRE CHECK'},
    {id: 7, title: 'EXTERNAL PAINTING - PRE CHECKS'},
    {id: 8, title: 'Marble Flooring - Post Checks'},
    {id: 9, title: 'WOODEN FLOORING - POST CHECKS'},
    {id: 10, title: 'TILE FLOORING - POST CHECKS'},
    {id: 11, title: 'VERTICAL EXPANSION JOINT'},
    {id: 12, title: 'Bitumen road works'},
    {id: 13, title: 'Backfilling & compaction'},
    {id: 14, title: 'Concrete Road'},
    {id: 15, title: 'GSB & WMM PREPARATION'},
  ]

  const [wirDataList, setWirDataList] = useState([])

  const onItemOpen = ind => {
    let tempData = wirDataList
    tempData.map((item, index) => {
      if (index == ind) {
        item.isOpen = true
      } else {
        item.isOpen = false
      }
      let temp = []
      tempData.map(item => {
        temp.push(item)
      })

      setWirDataList(temp)
    })
  }

  const getWIRListFromDatabase = async () => {
    filters = `ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected NOT IN (0, 1)`

    const data = await SqliteHelper.getWirList(filters)
    setWirDataList(
      data.map(item => ({...item, isOpen: false, isSelected: false})),
    )
  }

  useEffect(() => {
    getWIRListFromDatabase()
  }, [])
  return [activitiesData, wirDataList, onItemOpen]
}
