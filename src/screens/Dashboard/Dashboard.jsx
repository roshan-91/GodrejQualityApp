import {FlatList, StyleSheet, View, TouchableOpacity , ScrollView} from 'react-native';
import React from 'react';
import PrimaryText from '../../components/UI/PrimaryText';
import {useDashboard} from './useDashboard';
import DashboardItem from '../../components/UI/DashboardItem';
import {fullWidth} from '../../constants/GlobalStyle';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../../components/UI/Header';
import SafeView from '../../components/UI/SafeView';
import { colors, commonStyles } from '../../utils/theme';
import Loader from '../../components/UI/Loader';


const Dashboard = ({route, navigation}) => {
  const outerData = [1, 2, 3]; // Example outer data
  const innerData = [1, 2, 3, 4, 4, 4, 4, 6];

  const [mobileDbData, SessionData, onPress , syncAllData , isDataLoading] = useDashboard(route, navigation);

  return (
    <SafeView style={styles.root}>

      <Header title={'Dashboard'} />


      <ScrollView style={styles.container}>
        <TouchableOpacity onPress={syncAllData} style={styles.sync}>
          <PrimaryText paddingRight={4}>Sync data</PrimaryText>
          <Ionicons name="sync" size={16} />
        </TouchableOpacity>
        <PrimaryText isSemiBold>Daily Tasks</PrimaryText>
        <FlatList
          data={mobileDbData}
          keyExtractor={(item, index) => `outer-${index}`}
          renderItem={({item, index}) => {
         
            
            return(
            <View style={[styles.outerItem , commonStyles.shadowElevation_5]}>
              <PrimaryText isColor={colors.pri} isSemiBold  paddingTop={4} paddingBottom={4}>{item?.Title}</PrimaryText>

              <FlatList
                numColumns={3}
                data={item.SubItems}
                keyExtractor={(item, index) => `inner-${index}`}
                renderItem={({item, index}) => {
                 
                  if (item?.Access?.includes(SessionData.Category)) {
                    return (
                      <View style={[styles.innerItem , commonStyles.shadowElevation_2]}>
                        <DashboardItem
                          navigation={navigation}
                          itemData={item}
                          count={item.Count || 0}
                          icon={item.Icon}
                          style={styles.item}
                          onPress={() => onPress(item)}
                        />
                      </View>
                    );
                  }
                }}
              />
            </View>
    )}}
        />
      </ScrollView>
      <Loader loading={isDataLoading}/>
    </SafeView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  root:{
    flex:1
  },
  container: {
    flex: 1,
    paddingHorizontal:20,
    paddingTop:12,
  },
  outerItem: {
    backgroundColor: colors.lightGray,
    padding: 10,
    marginVertical: 8,
    borderRadius: 8,
  },
  sync: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  innerItem: {
    backgroundColor: colors.white,
    padding: 8,
    marginVertical: 4,
    borderRadius: 4,
    margin: 3,
  },
  item: {
    width: fullWidth / 3 - 40,
    maxWidth: fullWidth / 3 - 40,
    minWidth: fullWidth / 3 - 40,
  },
});
