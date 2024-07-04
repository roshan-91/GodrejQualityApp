import {
  StyleSheet,
  View,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import React from 'react';
import {useDashboard} from './useDashboard';
import SafeView from '../../components/UI/SafeView';
import Header from '../../components/UI/Header';
import PrimaryText from '../../components/UI/PrimaryText';
import DashboardItem from '../../components/UI/DashboardItem';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors, commonStyles, fullWidth} from '../../utils/theme';

const numColumns = 3;
const screenWidth = Dimensions.get('window').width;

const Dashboard = ({route, navigation}) => {
  const [mobileDbData, SessionData, onPress] = useDashboard(route, navigation);

  const formatData = (data, numColumns) => {
    const numberOfFullRows = Math.floor(data.length / numColumns);
    let numberOfElementsLastRow = data.length - (numberOfFullRows * numColumns);
    while (numberOfElementsLastRow !== numColumns && numberOfElementsLastRow !== 0) {
      data.push({ key: `blank-${numberOfElementsLastRow}`, empty: true });
      numberOfElementsLastRow++;
    }
    return data;
  };

  const renderItem = ({ item }) => {
    if (item.empty) {
      return <View style={[styles.item, styles.itemInvisible]} />;
    }

    if (item?.Access?.includes(SessionData.Category)) {
      return (
        <DashboardItem
          navigation={navigation}
          itemData={item}
          count={item.Count || 0}
          icon={item.Icon}
          style={styles.item}
          onPress={() => onPress(item)}
        />
      );
    } else {
      return <View style={[styles.item, styles.itemInvisible]} />;
    }
  };

  const renderSection = ({item}) => {
    return (
      <View style={styles.sectionContainer}>
        <TouchableOpacity style={[styles.btn, commonStyles.shadowElevation_5]}>
          <PrimaryText isSemiBold>{item?.Title}</PrimaryText>
        </TouchableOpacity>
        <View style={styles.flatListContainer}>
        <FlatList
          data={item.data}
          renderItem={renderSection}
          keyExtractor={(item, index) => index.toString()}
        />
        
         
        </View>
      </View>
    );
  };

  return (
    <SafeView style={styles.root}>
      <Header title={'Dashboard'} />
      <View style={styles.container}>
        <TouchableOpacity style={styles.sync}>
          <PrimaryText paddingRight={4}>Sync data</PrimaryText>
          <Ionicons name="sync" size={16} />
        </TouchableOpacity>
        <PrimaryText isSemiBold>Daily Tasks</PrimaryText>
        
        <FlatList
          data={mobileDbData}
          renderItem={renderSection}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    </SafeView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  sync: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  item: {
    backgroundColor: 'white',
    margin: 8,
    height: 80,
   

  },
  itemInvisible: {
    backgroundColor: 'transparent',
  },
  sectionContainer: {
    marginBottom: 20,
  },
  flatListContainer: {
    flex: 1,
    width: fullWidth,
    // flexDirection: 'row',
    flexWrap: 'wrap',
  },
  btn: {
    borderWidth: 1.6,
    borderRadius: 4,
    width: 160,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
    borderColor: colors.btn,
    backgroundColor: colors.white,
  },
});
