import {
  FlatList,
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  Animated,
  ImageBackground,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import React, {useState, useEffect, useRef} from 'react';
import PrimaryText from '../../components/UI/PrimaryText';
import {useDashboard} from './useDashboard';
import DashboardItem from '../../components/UI/DashboardItem';
import {fullWidth, neoFontFamily} from '../../constants/GlobalStyle';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SafeView from '../../components/UI/SafeView';
import {colors, commonStyles, fullHeight} from '../../utils/theme';
import Loader from '../../components/UI/Loader';
import HomeProfile from '../../components/UI/HomeProfile';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {RouteName} from '../../constants/RouteName';
import SwipeButton from '../../components/UI/SwipeButton';

import ForceUpdateModal from '../../components/UI/ForceUpdateModal';
import DeleteVerificationModal from '../../components/UI/Modals/DeleteVerificationModal';
import Styles from '../Login/Login.style';
import YoutubePlayers from '../../components/UI/YoutubePlayerCardItem';
import AlcheymyBook from '../../components/UI/AlchymyBook';

import QsiCards from './components/QsiCards';
import Enums from '../../constants/Enums';

const Dashboard = ({route, navigation}) => {
  const [
    dataList,
    SessionData,
    onPress,
    syncAllData,
    isDataLoading,
    DashboardData,
    rejectedList,
    draftList,
    uploadDraftData,
    isVisible,
    onYesPress,
    onNoPress,
    forceUpdate,
    deleteModal,
    setDeleteModal,
    handleYesDeleteModal,
    handleMasterData,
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
    setShowDraftRefresh(checkAllCountsZero(draftList));
  }, [DashboardData, rejectedList, draftList, toggleState, isDataLoading]);

  const renderDashboardItems = data => (
    <FlatList
      numColumns={2}
      data={data}
      renderItem={({item, index}) => {
        const colors = [
          '#DBF3FE',
          '#EAE5FC',
          '#E0FFDB',
          '#D3F8E2',
          '#FFF6DB',
          '#FFDEAD',
        ];

        const backgroundColor = colors[index % colors.length];

        if (item?.Access?.includes(SessionData.Category)) {
          if (item.count === 0) {
            return null;
          }

          return (
            <View
              style={[
                {
                  height: 120,
                  flex: 1,
                  width: '100%',
                  margin: 6,
                  borderRadius: 8,
                  backgroundColor: backgroundColor,
                  marginBottom: index % 3 === 2 ? 12 : 12,
                  marginRight: index % 3 !== 2 ? 6 : 6,
                },
                commonStyles.shadowElevation_5,
              ]}>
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
          );
        }
      }}
      keyExtractor={(item, index) => index.toString()}
    />
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  // Handle pagination
  const handleScroll = event => {
    const pageIndex = Math.round(event.nativeEvent.contentOffset.x / fullWidth);
    setCurrentIndex(pageIndex);
  };
  const datas = [
    {
      id: 1,
      header: 'Ask Dhruv',
      firstLine: 'Your GenAI chatbot for 90+.',
      secondLine: 'Quality SOPs with instant answers!',
      btnName: 'Access Now',
      img: require('../../assets/images/dhr.jpg'),
      routeName: RouteName.ChatBotHome,
    },
    {
      id: 2,
      header: 'Alchemy Qbook',
      firstLine: 'Your One Stop Access to ',
      secondLine: 'CTQs, Checklists & SOP videos.',
      btnName: 'Access Now',
      img: require('../../assets/images/bg2.jpg'),
      routeName: RouteName.ViewSop,
    },
  ];

  return (
    <SafeView style={styles.root}>
      <HomeProfile navigation={navigation} SessionData={SessionData} />
      <ScrollView>
        <View>
          <FlatList
            data={datas}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => {
              return (
                <View style={{width: fullWidth}}>
                  <AlcheymyBook navigation={navigation} item={item} />
                </View>
              );
            }}
            onMomentumScrollEnd={handleScroll}
          />
          <View style={styles.paginationContainer}>
            {datas.map((_, index) => (
              <TouchableOpacity key={index} style={styles.dotContainer}>
                <View
                  style={[
                    styles.dot,
                    index === currentIndex
                      ? styles.activeDot
                      : styles.inactiveDot,
                  ]}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {SessionData.Category != Enums.USER_TYPE.CONTRACTOR && (
          <QsiCards navigation={navigation} />
        )}

        {isDataLoading ? (
          <View style={{paddingTop: 60}}>
            <ActivityIndicator size={22} color={colors.pri} />
            <PrimaryText isSemiBold isCenter paddingTop={20}>
              Data is loading please wait.
            </PrimaryText>
          </View>
        ) : (
          <>
            <View style={styles.main}>
              <FlatList
                data={[1, 2, 3]}
                showsVerticalScrollIndicator={false}
                style={styles.container}
                renderItem={({index}) => {
                  return (
                    <View>
                      {index == 0 && (
                        <View style={{marginVertical: 8}}>
                          <SwipeButton
                            onToggle={handleToggle}
                            showDraftRefresh={showDraftRefresh}
                          />
                        </View>
                      )}
                      {index == 1 && !toggleState && (
                        <View style={{alignSelf: 'center'}}>
                          <TouchableOpacity
                            onPress={handleMasterData}
                            style={[
                              styles.btn,
                              {
                                backgroundColor: colors.btn,
                                width: 140,
                              },
                            ]}>
                            <PrimaryText
                              paddingRight={10}
                              isSemiBold
                              isWhite
                              size_12>
                              Master Data
                            </PrimaryText>
                            <AntDesign
                              name="download"
                              color={colors.white}
                              size={12}
                            />
                          </TouchableOpacity>
                        </View>
                      )}
                      {index == 2 && (
                        <View>
                          {!toggleState ? (
                            <View>
                              <View style={styles.btnCard}>
                                <TouchableOpacity
                                  onPress={syncAllData}
                                  style={styles.sync}>
                                  <PrimaryText
                                    size_12
                                    paddingRight={4}
                                    isSemiBold
                                    isWhite>
                                    {'Download'}
                                  </PrimaryText>
                                  <AntDesign
                                    name="download"
                                    color={colors.white}
                                    size={16}
                                  />
                                </TouchableOpacity>
                                <TouchableOpacity
                                  onPress={uploadDraftData}
                                  style={styles.sync}>
                                  <PrimaryText
                                    size_12
                                    paddingRight={4}
                                    isSemiBold
                                    isWhite>
                                    {'Upload'}
                                  </PrimaryText>
                                  <Ionicons
                                    name="cloud-upload-outline"
                                    color={colors.white}
                                    size={16}
                                  />
                                </TouchableOpacity>
                              </View>
                              <TouchableOpacity>
                                <PrimaryText
                                  isCenter
                                  paddingTop={8}
                                  paddingBottom={8}
                                  isBold
                                  size_12>
                                  PENDING COUNT
                                </PrimaryText>
                              </TouchableOpacity>
                              {showPendingRefresh ? (
                                <View style={styles.refreshContainer}>
                                  <PrimaryText isSemiBold size_12>
                                    No pending tasks found.
                                  </PrimaryText>
                                  <TouchableOpacity
                                    style={{marginVertical: 12}}
                                    onPress={syncAllData}>
                                    <AntDesign
                                      name="download"
                                      color={colors.black}
                                      size={28}
                                      style={styles.boldIcon}
                                    />
                                  </TouchableOpacity>
                                </View>
                              ) : (
                                <>
                                  {renderDashboardItems(DashboardData)}
                                  {rejectedList.length > 0 && (
                                    <View style={{paddingBottom: 80}}>
                                      <PrimaryText
                                        isBold
                                        size_12
                                        isCenter
                                        paddingTop={8}
                                        paddingBottom={8}>
                                        REJECTED COUNT
                                      </PrimaryText>

                                      {showRejectedRefresh ? (
                                        <View style={[styles.refreshContainer]}>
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
                              <PrimaryText isSemiBold size_12>
                                Dashboard: Newly created module items only
                                shown.
                              </PrimaryText>
                              <View style={styles.btnCard}>
                                <TouchableOpacity
                                  onPress={uploadDraftData}
                                  style={styles.sync}>
                                  <PrimaryText
                                    size_12
                                    paddingRight={4}
                                    isSemiBold
                                    isWhite>
                                    {'Upload'}
                                  </PrimaryText>
                                  <Ionicons
                                    name="cloud-upload-outline"
                                    color={colors.white}
                                    size={14}
                                  />
                                </TouchableOpacity>
                              </View>
                              <TouchableOpacity>
                                <PrimaryText
                                  isCenter
                                  paddingTop={8}
                                  paddingBottom={8}
                                  isBold
                                  size_12>
                                  DRAFT
                                </PrimaryText>
                              </TouchableOpacity>
                              {showDraftRefresh ? (
                                <View style={styles.refreshContainer}>
                                  <PrimaryText
                                    isSemiBold
                                    size_12
                                    paddingBottom={72}>
                                    No draft tasks found.
                                  </PrimaryText>
                                </View>
                              ) : (
                                renderDashboardItems(draftList)
                              )}
                            </View>
                          )}
                        </View>
                      )}
                    </View>
                  );
                }}
              />
            </View>
            {SessionData.IsBetaUser && (
              <View
                style={[styles.bottomCard1, commonStyles.shadowElevation_5]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate(RouteName.ChatBotHome)}>
                  <Image
                    source={require('../../assets/images/dhruv.jpg')}
                    style={{width: 30, height: 30}}
                  />
                </TouchableOpacity>
              </View>
            )}

            <View style={[styles.bottomCard, commonStyles.shadowElevation_5]}>
              <TouchableOpacity
                onPress={() => navigation.navigate(RouteName.Menu)}>
                <Image
                  source={require('../../assets/images/homed.png')}
                  style={{width: 30, height: 30}}
                />
              </TouchableOpacity>
            </View>
            <View
              style={{
                flex: 1,
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
              }}>
              <PrimaryText isSemiBold paddingBottom={12}>
                Powered By{' '}
                <PrimaryText isBold isColor={colors.pri}>
                  GPL IT
                </PrimaryText>
              </PrimaryText>
            </View>

            {!isDataLoading && isVisible && (
              <ForceUpdateModal
                isVisible={isVisible}
                onYesPress={onYesPress}
                onNoPress={onNoPress}
                forceUpdate={forceUpdate}
              />
            )}
          </>
        )}
      </ScrollView>
    </SafeView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.app_bg,
  },
  qsiCard: {
    marginHorizontal: 20,
    marginTop: 12,
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 8,
  },
  qsiBtn: {
    padding: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    backgroundColor: colors.pri,
  },
  container: {
    paddingBottom: 180,

    paddingHorizontal: 20,
    paddingTop: 12,
  },
  main: {
    justifyContent: 'space-between',
    flex: 1,
    paddingBottom: 60,
  },
  btnCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 8,
  },
  sync: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.pri,
    borderRadius: 4,
    marginTop: 8,
    width: 120,

    padding: 4,
    backgroundColor: colors.pri,
  },
  item: {
    width: fullWidth / 2 - 40,
    maxWidth: fullWidth / 2 - 40,
    minWidth: fullWidth / 2 - 40,
  },
  bottomCard: {
    position: 'absolute',
    backgroundColor: colors.white,
    bottom: 80,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
  },
  bottomCard1: {
    position: 'absolute',
    backgroundColor: colors.white,
    bottom: 120,
    marginBottom: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
  },
  btn: {
    borderRadius: 4,
    marginTop: 8,
    width: 120,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
    backgroundColor: colors.pri,
    flexDirection: 'row',
  },
  refreshContainer: {
    // flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },
  img: {
    height: 200,
    width: 200,
    objectFit: 'contain',
  },
  boldIcon: {
    textShadowColor: colors.black,

    fontWeight: 'bold',
  },
  upperBtn: {
    marginVertical: 8,
    borderWidth: 1.2,
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
    width: 120,
  },
  errorBtn: {
    backgroundColor: colors.transparent,
    borderWidth: 1.2,
    borderColor: colors.cadmiumRed,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  dotContainer: {
    marginHorizontal: 5,
  },
  dot: {
    width: 20,
    height: 2.6,
    borderRadius: 4,
  },
  activeDot: {
    backgroundColor: colors.pri,
  },
  inactiveDot: {
    backgroundColor: colors.gray,
  },
});
