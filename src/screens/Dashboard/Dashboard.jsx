import {
  FlatList,
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import PrimaryText from '../../components/UI/PrimaryText';
import {useDashboard} from './useDashboard';
import DashboardItem from '../../components/UI/DashboardItem';
import {fullWidth} from '../../constants/GlobalStyle';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SafeView from '../../components/UI/SafeView';
import {colors} from '../../utils/theme';
import Loader from '../../components/UI/Loader';
import HomeProfile from '../../components/UI/HomeProfile';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {RouteName} from '../../constants/RouteName';
import SwipeButton from '../../components/UI/SwipeButton';

const Dashboard = ({route, navigation}) => {
  const [
    mobileDbData,
    SessionData,
    onPress,
    syncAllData,
    isDataLoading,
    DashboardData,
    rejectedList,
    draftList,
    uploadDraftData,
  ] = useDashboard(route, navigation);

  const [toggleState, setToggleState] = useState(false); 
  const [showPendingRefresh, setShowPendingRefresh] = useState(false);
  const [showRejectedRefresh, setShowRejectedRefresh] = useState(false);
  const [showDraftRefresh, setShowDraftRefresh] = useState(false);

  const handleToggle = value => setToggleState(value);

  useEffect(() => {
    const checkAllCountsZero = data => data.every(item => item.count === 0);

    setShowPendingRefresh(checkAllCountsZero(DashboardData) && !toggleState);
    setShowRejectedRefresh(checkAllCountsZero(rejectedList) && !toggleState);
    setShowDraftRefresh(checkAllCountsZero(draftList) && toggleState);
  }, [DashboardData, rejectedList, draftList, toggleState, isDataLoading]);

  const renderDashboardItems = data => (
    <FlatList
      numColumns={2}
      data={data}
      renderItem={({item, index}) => {
        const colors = [
          '#DBF3FE', // light blue
          '#EAE5FC', // light lavender
          '#E0FFDB', // light green
          '#D3F8E2', // very light green
          '#FFF6DB', // light yellow
          '#FFDEAD', // light orange
        ];

        const backgroundColor = colors[index % colors.length];

        if (item?.Access?.includes(SessionData.Category)) {
          if (item.count === 0) {
            return null;
          }

          return (
            <View style={{flex: 1, flexDirection: 'column'}}>
              <View
                style={{
                  height: 120,
                  flex: 1,
                  margin: 6,
                  borderRadius: 8,
                  backgroundColor: backgroundColor,
                  marginBottom: index % 3 === 2 ? 12 : 6, 
                  marginRight: index % 3 !== 2 ? 6 : 0, 
                }}>
                <DashboardItem
                  navigation={navigation}
                  itemData={item}
                  count={item.Count || 0}
                  icon={item.Icon}
                  style={styles.item}
                  onPress={() => onPress(item)}
                  isDataLoading={isDataLoading}
                />
              </View>
            </View>
          );
        }
      }}
      keyExtractor={(item, index) => index.toString()}
    />
  );

  return (
    <SafeView style={styles.root}>
      <HomeProfile
        navigation={navigation}
        SessionData={SessionData}
        disabled={true}
      />
      <ScrollView style={styles.container}>
        <View style={{marginVertical: 8}}>
          <SwipeButton onToggle={handleToggle} />
        </View>
        {!toggleState ? (
          <View>
            <View style={styles.btnCard}>
              <TouchableOpacity style={styles.btn}>
                <PrimaryText isSemiBold size_12 isWhite>
                  Pending tasks
                </PrimaryText>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={syncAllData}
                style={styles.sync}
                >
                <PrimaryText paddingRight={4} isSemiBold>
                  {'Download'}
                </PrimaryText>
                <Ionicons
                  name="caret-down-sharp"
                  color={colors.black}
                  size={16}
                />
              </TouchableOpacity>
            </View>
            {showPendingRefresh ? (
              <View style={styles.refreshContainer}>
                <PrimaryText isSemiBold size_12>
                  No pending tasks found.
                </PrimaryText>
              </View>
            ) : (
              <>
                {renderDashboardItems(DashboardData)}
                {rejectedList.length > 0 && (
                  <View>
                    <TouchableOpacity style={styles.btn}>
                      <PrimaryText isSemiBold size_12 isWhite>
                        Rejected tasks
                      </PrimaryText>
                    </TouchableOpacity>
                    {showRejectedRefresh ? (
                      <View style={styles.refreshContainer}>
                        <PrimaryText isSemiBold size_12>
                          No rejected tasks found.
                        </PrimaryText>
                      </View>
                    ) : (
                      renderDashboardItems(rejectedList)
                    )}
                  </View>
                )}
              </>
            )}
          </View>
        ) : (
          <View>
             <View style={styles.btnCard}>
              <TouchableOpacity style={styles.btn}>
                <PrimaryText isSemiBold size_12 isWhite>
                  Pending tasks
                </PrimaryText>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={ uploadDraftData }
                style={styles.sync}
                >
                <PrimaryText paddingRight={4} isSemiBold>
                  {'Upload'}
                </PrimaryText>
                <Ionicons
                  name="caret-up-sharp"
                  color={colors.black}
                  size={16}
                />
              </TouchableOpacity>
            </View>
            {showDraftRefresh ? (
              <View style={styles.refreshContainer}>
                <PrimaryText isSemiBold size_12>
                  No draft tasks found.
                </PrimaryText>
              </View>
            ) : (
              renderDashboardItems(draftList)
            )}
          </View>
        )}
      </ScrollView>
      <Loader loading={isDataLoading} />
      <View style={styles.bottomCard}>
        <TouchableOpacity onPress={() => navigation.navigate(RouteName.Menu)}>
          <MaterialIcons name="dashboard" size={28} color="#AFEEEE" />
        </TouchableOpacity>
      </View>
    </SafeView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  btnCard:{
    flexDirection:"row",
    justifyContent:'space-between',
    alignItems:"center"

  },
  sync: {
    flexDirection: 'row',
    justifyContent:"center"
, alignItems:"center"  
    
  },
  item: {
    width: fullWidth / 3 - 40,
    maxWidth: fullWidth / 3 - 40,
    minWidth: fullWidth / 3 - 40,
  },
  bottomCard: {
    position: 'absolute',
    backgroundColor: '#aaa',
    bottom: 80,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
  },
  btn: {
    borderRadius: 4,
    marginTop: 8,
    width: 120,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6,
    backgroundColor: colors.pri,
  },
  refreshContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
});
