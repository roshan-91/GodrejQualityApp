import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
import {useDashboard} from './useDashboard';
import SafeView from '../../components/UI/SafeView';
import Header from '../../components/UI/Header';
import PrimaryText from '../../components/UI/PrimaryText';
import DashboardItem from '../../components/UI/DashboardItem';

const Dashboard = ({route, navigation}) => {
  const [] = useDashboard(route, navigation);



  return (
    <SafeView styles={styles.root}>
      <Header title={'Dashboard'} />
      
      <View style={styles.container}>
        <PrimaryText isSemiBold>All Pending task</PrimaryText>
        <PrimaryText isSemiBold>{"WIR"}</PrimaryText>
       <DashboardItem  moduleTitle={"Pending WIR"} count={12}/>
       <DashboardItem  moduleTitle={"Pending WIR"} count={12}/>
       <DashboardItem  moduleTitle={"Pending WIR"} count={12}/>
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
    paddingVertical: 20,
  },
  card: {
    paddingTop: 12,
  },
  subCard: {
    flexDirection: 'row',
    paddingLeft: 12,
    //  justifyContent:"center",
    alignItems: 'center',
    height: 40,
    borderWidth: 2,
    borderRadius: 4,
    marginTop: 8,
  },
});
