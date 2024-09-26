import {
  FlatList,
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  Animated,
  ImageBackground,
  ActivityIndicator,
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
import LinearGradient from 'react-native-linear-gradient';
import ForceUpdateModal from '../../components/UI/ForceUpdateModal';
import DeleteVerificationModal from '../../components/UI/Modals/DeleteVerificationModal';
import Styles from '../Login/Login.style';
import YoutubePlayers from '../../components/UI/YoutubePlayer';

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

  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const checkAllCountsZero = data => data.every(item => item.count === 0);

    setShowPendingRefresh(checkAllCountsZero(DashboardData) && !toggleState);
    setShowRejectedRefresh(checkAllCountsZero(rejectedList) && !toggleState);
    setShowDraftRefresh(checkAllCountsZero(draftList));
    const blink = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    blink.start();

    return () => blink.stop();
  }, [
    DashboardData,
    rejectedList,
    draftList,
    toggleState,
    isDataLoading,
    opacity,
  ]);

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

  return (
    <SafeView style={styles.root}>
      <HomeProfile navigation={navigation} SessionData={SessionData} />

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
            <TouchableOpacity
              onPress={() => navigation.navigate(RouteName.ViewSop)}
              style={[Styles.card1, commonStyles.shadowElevation_2]}>
              <ImageBackground
                source={require('../../assets/images/bg2.jpg')}
                style={Styles.bgImg}
                imageStyle={Styles.bgImg}>
                <LinearGradient
                  colors={[
                    'rgba(0, 0, 0, 0.9)', // Darker on the left side
                    'rgba(0, 0, 0, 0.6)', // Gradual transition
                    'rgba(0, 0, 0, 0.3)',
                    'transparent',
                  ]}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 0}}
                  style={Styles.gradientOverlay}
                />
                <View style={Styles.cardContent}>
                  <View>
                    <PrimaryText isWhite size_28 isBold paddingTop={4}>
                      Alchemy Qbook
                    </PrimaryText>
                    <PrimaryText
                      isWhite
                      size_12
                      isBold
                      paddingTop={12}
                      paddingBottom={8}>
                      Your One Stop Access to {'\n'}CTQs, Checklists & SOP
                      videos.
                    </PrimaryText>
                  </View>
                  <TouchableOpacity
                    style={{
                      marginTop: 8,
                      backgroundColor: colors.btn,
                      width: 160,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: 4,
                      marginBottom: 8,
                    }}
                    onPress={() => navigation.navigate(RouteName.ViewSop)}>
                    <Animated.View style={{opacity}}>
                      <PrimaryText
                        isWhite
                        size_12
                        isBold
                        paddingTop={8}
                        paddingBottom={8}>
                        Access NOW
                      </PrimaryText>
                    </Animated.View>
                  </TouchableOpacity>
                </View>
              </ImageBackground>
            </TouchableOpacity>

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
                              Dashboard: Newly created module items only shown.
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
    </SafeView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.app_bg,
  },
  container: {
    paddingBottom: 180,

    paddingHorizontal: 20,
    paddingTop: 12,
  },
  main: {
    justifyContent: 'space-between',
    flex: 1,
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
});
