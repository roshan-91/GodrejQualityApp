import {Alert} from 'react-native';
import {useState, useEffect} from 'react';
import * as SqliteHelper from '../../../utils/localStorage/sqlite.utils';
import * as AuditDownloader from '../../../services/AuditDownload.service';
import * as SuggestionService from '../../../services/Suggestion.service';
import * as DateTimeHelper from './../../../utils/datetime.utils';
import Enums from '../../../constants/Enums';
import {RouteName} from '../../../constants/RouteName';

export default function useGeoFenceList(route, navigation) {
  const [geoFenceList, setGeoFenceList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async Id => {
    const confirmed = await new Promise(resolve => {
      Alert.alert(
        'Delete GeoFens Data',
        'Are you sure you want to delete?',
        [
          {
            text: 'Cancel',
            onPress: () => resolve(false),
            style: 'cancel',
          },
          {
            text: 'OK',
            onPress: () => resolve(true),
          },
        ],
        {cancelable: false},
      );
    });

    if (confirmed) {
      try {
        await SqliteHelper.deleteGeoFence(Id);
        await getGeoFenceListFromDatabase();
      } catch (error) {
        console.error('Error deleting GeoFence data:', error);
      }
    } else {
      console.log('Deletion cancelled by user.');
    }
  };

  const handleEdit = item => {
    navigation.navigate(RouteName.GeoFenceNew, {GeoFenceData: item});
  };

  const handleRefresh = async () => {
    getGeoFenceListFromDatabase();
  };

  const getGeoFenceListFromDatabase = async () => {
    setIsDataLoading(true);
    let orderBy = 'Id DESC';
    let filters = '';

    await SqliteHelper.getGeoFenceList(filters, orderBy)
      .then(async data => {
        setGeoFenceList(data);
      })
      .catch(error => {
        setError(error.toString());
      })
      .finally(() => {
        setIsDataLoading(false);
      });
  };

  useEffect(() => {
    async function getGeoFensList() {
      await getGeoFenceListFromDatabase();
    }

    getGeoFensList();
  }, []);

  return [
    geoFenceList,
    isDataLoading,
    error,
    handleDelete,
    handleEdit,
    handleRefresh,
  ];
}
