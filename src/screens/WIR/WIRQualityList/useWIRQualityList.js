import {useEffect, useState} from 'react';
import * as SqliteHelper from '../../../utils/localStorage/sqlite.utils';
import Enums from '../../../constants/Enums';
import {Alert} from 'react-native';

export default function useWIRQualityList(route, navigation) {
  let activitiesData = [
    {
      id: 2233,
      title: 'ALUMINIUM WINDOW WORKS - POST-CHECKS',
      isSelected: false,
    },
    {
      id: 2239,
      title: 'PRECAST CONCRETE ERECTION - POST CHECK',
      isSelected: false,
    },
    {id: 2256, title: 'EPOXY FLOORING - PRE CHECK', isSelected: false},
    {id: 2259, title: 'EXTERNAL PAINTING - PRE CHECKS', isSelected: false},
    {id: 2260, title: 'EXTERNAL PAINTING - DURING CHECKS', isSelected: false},
    {id: 2261, title: 'EXTERNAL PLASTERING - PRE CHECKS', isSelected: false},
    {id: 2262, title: 'EXTERNAL PLASTERING - DURING CHECKS', isSelected: false},
    {id: 2263, title: 'EXTERNAL PLASTERING - POST CHECKS', isSelected: false},
    {id: 2276, title: 'INTERNAL PAINTING - PRE CHECKS', isSelected: false},
    {id: 2277, title: 'INTERNAL PAINTING -DURING CHECKS', isSelected: false},
    {id: 2278, title: 'INTERNAL PAINTING - POST CHECKS', isSelected: false},
    {id: 2282, title: 'MASS CONCRETING - PRE POUR', isSelected: false},
    {id: 2283, title: 'MASS CONCRETING - DURING POUR', isSelected: false},
    {id: 2301, title: 'STRUCTURAL CONCRETE - POST POUR', isSelected: false},
    {id: 2303, title: 'STRUCTURAL CONCRETE - PRE CHECKS', isSelected: false},
    {id: 2307, title: 'TILE FLOORING - POST CHECKS', isSelected: false},
    {id: 2316, title: 'WOODEN FLOORING - POST CHECKS', isSelected: false},
    {id: 2378, title: 'TERRACE WATERPROOFING - PRE CHECKS', isSelected: false},
    {
      id: 2379,
      title: 'TERRACE WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {id: 2380, title: 'TERRACE WATERPROOFING - POST CHECKS', isSelected: false},
    {id: 3234, title: 'EXTERNAL PAINTING - POST CHECKS', isSelected: false},
    {id: 3282, title: 'Marble Flooring - Post Checks', isSelected: false},
    {id: 3314, title: 'Backfilling & compaction', isSelected: false},
    {id: 3319, title: 'Piling Work - Post concreting check', isSelected: false},
    {id: 3343, title: 'Bitumen road works', isSelected: false},
    {id: 3347, title: 'Chemical Re-Baring', isSelected: false},
    {id: 3348, title: 'Concrete Road', isSelected: false},
    {id: 3370, title: 'VERTICAL EXPANSION JOINT', isSelected: false},
    {id: 3608, title: 'GSB & WMM PREPARATION', isSelected: false},
    {id: 3632, title: 'OLD RCC STRUCTURE REPAIR PRE CHECKS', isSelected: false},
    {
      id: 3633,
      title: 'OLD RCC STRUCTURE REPAIR DURING CHECKS',
      isSelected: false,
    },
    {
      id: 3634,
      title: 'OLD RCC STRUCTURE REPAIR POST CHECKS',
      isSelected: false,
    },
    {id: 3641, title: 'CATHODIC PROTECTION WORK-PRE CHECK', isSelected: false},
    {
      id: 3642,
      title: 'CATHODIC PROTECTION WORK-DURING CHECK',
      isSelected: false,
    },
    {id: 3643, title: 'CATHODIC PROTECTION WORK-POST CHECK', isSelected: false},
    {
      id: 2339,
      title: 'LIFT PIT CEMENTITIOUS WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2340,
      title: 'LIFT PIT CEMENTITIOUS WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2341,
      title: 'LIFT PIT CEMENTITIOUS WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 2342,
      title: 'LIFT PIT MEMBRANE ( HDPE)WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2343,
      title: 'LIFT PIT MEMBRANE ( HDPE)WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2344,
      title: 'LIFT PIT MEMBRANE( HDPE) WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 2345,
      title: 'OVERHEAD WATER TANK WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2346,
      title: 'OVERHEAD WATER TANK WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2347,
      title: 'OVERHEAD WATER TANK WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 2348,
      title: 'PIPE PENETRATION WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2349,
      title: 'PIPE PENETRATION WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2350,
      title: 'PIPE PENETRATION WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {id: 2351, title: 'PODIUM WATERPROOFING - PRE CHECKS', isSelected: false},
    {
      id: 2352,
      title: 'PODIUM WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {id: 2353, title: 'PODIUM WATERPROOFING - POST CHECKS', isSelected: false},
    {
      id: 2354,
      title: 'RETAINING WALL CONFINED WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2355,
      title: 'RETAINING WALL CONFINED WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2356,
      title: 'RETAINING WALL CONFINED WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 2357,
      title: 'RETAINING WALL UNCONFINED WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2358,
      title: 'RETAINING WALL UNCONFINED WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2359,
      title: 'RETAINING WALL UNCONFINED WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {id: 2360, title: 'STP HDPE WATERPROOFING - PRE CHECKS', isSelected: false},
    {
      id: 2361,
      title: 'STP HDPE WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2362,
      title: 'STP HDPE  WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {id: 2363, title: 'STP SBS WATERPROOFING - PRE CHECKS', isSelected: false},
    {
      id: 2364,
      title: 'STP SBS WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {id: 2365, title: 'STP SBS WATERPROOFING - POST CHECKS', isSelected: false},
    {
      id: 2366,
      title: 'STP COAL TAR EPOXY WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2367,
      title: 'STP COAL TAR EPOXY WATERPROOFING ( Inside) - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2368,
      title: 'STP COAL TAR EPOXY WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 2369,
      title: 'SWIMMING POOL CEMENTITIOUS WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2370,
      title: 'SWIMMING POOL CEMENTITIOUS WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2371,
      title: 'SWIMMING POOL CEMENTITIOUS WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 2372,
      title: 'SWIMMING POOL HDPE WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2373,
      title: 'SWIMMING POOL HDPE WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2374,
      title: 'SWIMMING POOL HDPE WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 2375,
      title: 'SWIMMING POOL SBS WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2376,
      title: 'SWIMMING POOL SBS WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2377,
      title: 'SWIMMING POOL SBS WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {id: 2383, title: 'TOILET WATERPROOFING - PRE CHECKS', isSelected: false},
    {
      id: 2384,
      title: 'TOILET WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {id: 2385, title: 'TOILET WATERPROOFING - POST CHECKS', isSelected: false},
    {
      id: 2386,
      title: 'UNDERGROUND WATER TANK WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2387,
      title: 'UNDERGROUND WATER TANK WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2388,
      title: 'UNDERGROUND WATER TANK WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 2389,
      title: 'UPSTANDS IN TERRACES WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2390,
      title: 'UPSTANDS IN TERRACES WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2391,
      title: 'UPSTANDS IN TERRACES WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 2392,
      title: 'PILE HEAD WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2393,
      title: 'PILE HEAD WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2394,
      title: 'PILE HEAD WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {id: 2395, title: 'FOOTING WATERPROOFING - PRE CHECKS', isSelected: false},
    {
      id: 2396,
      title: 'FOOTING WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {id: 2397, title: 'FOOTING WATERPROOFING - POST CHECKS', isSelected: false},
    {
      id: 2398,
      title: 'PRESSURE RELEASE PIPE & ROCK ANCHORS WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 2399,
      title:
        'PRESSURE RELEASE PIPE & ROCK ANCHORS WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 2400,
      title: 'PRESSURE RELEASE PIPE & ROCK ANCHORS WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {id: 2401, title: 'RAFT WATERPROOFING - PRE CHECK', isSelected: false},
    {id: 2402, title: 'RAFT WATERPROOFING - DURING CHECK', isSelected: false},
    {id: 2403, title: 'RAFT WATERPROOFING - POST CHECK', isSelected: false},
    {
      id: 3231,
      title: 'LIFT PIT MEMBRANE (SBS Membrane )WATERPROOFING - PRE CHECKS',
      isSelected: false,
    },
    {
      id: 3232,
      title: 'LIFT PIT MEMBRANE ( SBS)WATERPROOFING - DURING CHECKS',
      isSelected: false,
    },
    {
      id: 3233,
      title: 'LIFT PIT MEMBRANE( SBS membrane) WATERPROOFING - POST CHECKS',
      isSelected: false,
    },
    {
      id: 3726,
      title:
        'CRYSTALLINE SLURRY COATING WATERPROOFING TREATMENT FOR RETAINING WALL-PRE CHECK',
      isSelected: false,
    },
    {
      id: 3727,
      title:
        'CRYSTALLINE SLURRY COATING WATERPROOFING TREATMENT FOR RETAINING WALL-DURING CHECK',
      isSelected: false,
    },
    {
      id: 3728,
      title:
        'CRYSTALLINE SLURRY COATING WATERPROOFING TREATMENT FOR RETAINING WALL-POST CHECK',
      isSelected: false,
    },
  ];

  const {type} = route.params;
  const listType = type;

  const [wirDataList, setWirDataList] = useState([]);
  const [originalWirDataList, setOriginalWirDataList] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [activitiesList, setActivitiesList] = useState(activitiesData);

  const onTapCheckBox = val => {
    const updatedData = activitiesList.map(item =>
      item.id === val.id ? {...item, isSelected: !item.isSelected} : item,
    );

    setActivitiesList(updatedData);

    const selectedActivityIds = updatedData
      .filter(item => item.isSelected)
      .map(item => item.id);

    if (selectedActivityIds.length === 0) {
      setWirDataList(originalWirDataList);
    } else {
      const filteredWirData = originalWirDataList.filter(wir =>
        selectedActivityIds.includes(wir.ActivityId),
      );
      setWirDataList(filteredWirData);
    }
  };

  const handleSearch = e => {
    const query = e.toLowerCase();
    const filteredActivities = activitiesData.filter(activity =>
      activity.title.toLowerCase().includes(query),
    );
    setActivitiesList(filteredActivities);
  };

  const onItemOpen = ind => {
    let tempData = wirDataList;
    tempData.map((item, index) => {
      if (index == ind) {
        item.isOpen = true;
      } else {
        item.isOpen = false;
      }
      let temp = [];
      tempData.map(item => {
        temp.push(item);
      });

      setWirDataList(temp);
    });
  };

  const onCheckBoxPress = ind => {
    let tempData = wirDataList;
    tempData.map((item, index) => {
      if (index == ind) {
        item.isSelected = !item.isSelected;
      }
      let temp = [];
      tempData.map(item => {
        temp.push(item);
      });
      const allSelected = tempData.every(item => item.isSelected);
      setSelectAll(allSelected);
      setWirDataList(temp);
    });
  };

  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);

    let tempData = wirDataList;
    tempData.map((item, index) => {
      item.isSelected = newSelectAll;

      let temp = [];
      tempData.map(item => {
        temp.push(item);
      });

      setWirDataList(temp);
    });
  };

  const onEditPress = async itemData => {
    let historicData = undefined;

    navigation.navigate('WIRNew', {
      wirData: {...itemData, HistoricData: historicData},
      type: listType,
    });
  };

  const onTapSwipeIgonre = async item => {
    try {
      await SqliteHelper.updateWIRRejectionData(-2, item.Id);
      console.log('Approval Data Updated for ID:', item.Id);
    } catch (error) {
      console.error('Error updating rejection data:', error);
    } finally {
      await getWIRListFromDatabase();
    }
  };

  const handleIgonre = async () => {
    const selectedIgnoreWir = wirDataList.filter(item => item.isSelected);

    if (selectedIgnoreWir.length === 0) {
      return;
    }

    Alert.alert(
      'Confirm Ignore',
      'Are you sure you want to ignore this WIR?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Ignore',
          onPress: async () => {
            try {
              for (let i = 0; i < selectedIgnoreWir.length; i++) {
                try {
                  await SqliteHelper.updateWIRRejectionData(
                    -2,
                    selectedIgnoreWir[i].Id,
                  );
                } catch (error) {
                  console.error('Error updating rejection data:', error);
                }
              }
            } catch (masterError) {
            } finally {
              await getWIRListFromDatabase();
            }
          },
          style: 'destructive',
        },
      ],
      {cancelable: true},
    );
  };

  const getWIRListFromDatabase = async () => {
    filters = `ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_SQH}' AND IsRejected NOT IN (0, 1,-2)`;

    const data = await SqliteHelper.getWirList(filters);
    setWirDataList(
      data.map(item => ({...item, isOpen: false, isSelected: false})),
    );
    setOriginalWirDataList(
      data.map(item => ({...item, isOpen: false, isSelected: false})),
    );
  };

  useEffect(() => {
    getWIRListFromDatabase();
  }, []);
  return [
    activitiesList,
    wirDataList,
    onItemOpen,
    onCheckBoxPress,
    handleSelectAll,
    selectAll,
    onTapCheckBox,
    onEditPress,
    handleIgonre,
    onTapSwipeIgonre,
    handleSearch,
  ];
}
