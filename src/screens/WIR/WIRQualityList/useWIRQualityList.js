import {useEffect, useState} from 'react'
import * as SqliteHelper from '../../../utils/sqlite.utils'
import Enums from '../../../constants/Enums'

export default function useWIRQualityList () {
  let activitiesData = [
    {id: 2282, title: 'MASS CONCRETING - PRE POUR', isSelected: false},
    {id: 2283, title: 'MASS CONCRETING - DURING POUR', isSelected: false},
    {id: 2303, title: 'STRUCTURAL CONCRETE - PRE CHECKS', isSelected: false},
    {id: 2301, title: 'STRUCTURAL CONCRETE - POST POUR', isSelected: false},
    {id: 3319, title: 'Piling Work - Post concreting check', isSelected: false},
    {id: 3347, title: 'Chemical Re-Baring', isSelected: false},
    {
      id: 2239,
      title: 'PRECAST CONCRETE ERECTION - POST CHECK',
      isSelected: false,
    },
    {id: 2261, title: 'EXTERNAL PLASTERING - PRE CHECKS', isSelected: false},
    {
      id: 2233,
      title: 'ALUMINIUM WINDOW WORKS - POST-CHECKS',
      isSelected: false,
    },
    {id: 2256, title: 'EPOXY FLOORING - PRE CHECK', isSelected: false},
    {id: 2259, title: 'EXTERNAL PAINTING - PRE CHECKS', isSelected: false},
    {id: 3282, title: 'Marble Flooring - Post Checks', isSelected: false},
    {id: 2316, title: 'WOODEN FLOORING - POST CHECKS', isSelected: false},
    {id: 2307, title: 'TILE FLOORING - POST CHECKS', isSelected: false},
    {id: 3370, title: 'VERTICAL EXPANSION JOINT', isSelected: false},
    {id: 3343, title: 'Bitumen road works', isSelected: false},
    {id: 3314, title: 'Backfilling & compaction', isSelected: false},
    {id: 3348, title: 'Concrete Road', isSelected: false},
    {id: 3608, title: 'GSB & WMM PREPARATION', isSelected: false},
  ]

  const [wirDataList, setWirDataList] = useState([])
  const [selectAll, setSelectAll] = useState(false)
  const [activitiesList, setActivitiesList] = useState(activitiesData)

  const onTapCheckBox = val => {
    const updatedData = activitiesList.map(item =>
      item.id === val.id ? {...item, isSelected: !item.isSelected} : item,
    )

    setActivitiesList(updatedData)
  }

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

  const onCheckBoxPress = ind => {
    let tempData = wirDataList
    tempData.map((item, index) => {
      if (index == ind) {
        item.isSelected = !item.isSelected
      }
      let temp = []
      tempData.map(item => {
        temp.push(item)
      })
      const allSelected = tempData.every(item => item.isSelected)
      setSelectAll(allSelected)
      setWirDataList(temp)
    })
  }

  const handleSelectAll = () => {
    const newSelectAll = !selectAll
    setSelectAll(newSelectAll)

    let tempData = wirDataList
    tempData.map((item, index) => {
      item.isSelected = newSelectAll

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
  return [
    activitiesList,
    wirDataList,
    onItemOpen,
    onCheckBoxPress,
    handleSelectAll,
    selectAll,
    onTapCheckBox,
  ]
}
