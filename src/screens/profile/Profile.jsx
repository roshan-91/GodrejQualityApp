import {
  StyleSheet,
  Image,
  View,
  TouchableOpacity,
  FlatList,
  ScrollView
} from 'react-native';
import React, { useState } from 'react';
import SafeView from '../../components/UI/SafeView';
import PrimaryText from '../../components/UI/PrimaryText';
import Header from '../../components/UI/Header';
import {colors, commonStyles} from '../../utils/theme';
import {useSelector} from 'react-redux';
import {useProfile} from './useProfile';
import * as StringHelper from '../../utils/string.utils';
import MapScreen from './MapScreen/MapScreen';

const Profile = ({navigation}) => {
  const [listShown , setListShown]= useState(false)
  const [towerLatLong] = useProfile(navigation);
  const SessionData = useSelector(state => state.Session);

  return (
    <SafeView styles={styles.root}>
      <Header title={'Profile'} />
      <View style={{paddingBottom: 90}}>
        <FlatList
          data={[1, 1, 1]}
          renderItem={({item, index}) => {
            return (
              <>
                {index === 0 && (
                  <View
                    style={[styles.mainContent, commonStyles.shadowElevation_5]}>
                    <View style={styles.profileSection}>
                      <View style={{paddingRight: 24}}>
                        <Image
                          source={require('../../assets/images/profile.png')}
                          style={styles.img}
                        />
                      </View>
                      <View>
                        <PrimaryText isSemiBold>
                          {SessionData.UserName}
                        </PrimaryText>
                        <PrimaryText isSemiBold paddingTop={4}>
                          {SessionData.LastLogOn}
                        </PrimaryText>
                      </View>
                    </View>
                    <View style={styles.subContent}>
                      <PrimaryText>
                        Id :{' '}
                        <PrimaryText isSemiBold>
                          {SessionData.UserId}
                        </PrimaryText>{' '}
                      </PrimaryText>
                      <PrimaryText>
                        Email :{' '}
                        <PrimaryText isSemiBold>
                          {SessionData.EmailAddress}
                        </PrimaryText>{' '}
                      </PrimaryText>
                    </View>
                  </View>
                )}

               
              </>
            );
          }}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    
    </SafeView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  mainContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    borderRadius: 4,
    backgroundColor: '#F0F8FF',
    margin: 16,
  },
  img: {
    objectFit: 'contain',
    height: 52,
    width: 52,
    borderRadius: 30,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subContent: {
    paddingVertical: 20,
  },
  mapCard: {
    marginHorizontal: 16,
    borderWidth: 1.2,
    padding: 8,
    borderRadius: 4,
    borderColor: colors.pri,
    backgroundColor: '#F0F8FF',
    paddingHorizontal: 16,
    minHeight: 300, // Adjust as needed
  },
  projectCard: {
 flex:1,
    padding: 8,
    marginVertical: 20,
    borderRadius: 4,
    overflow: 'hidden',
  },
  projectItem: {
    marginTop: 10,
    padding: 8,
    backgroundColor: colors.white,
    borderRadius: 4,
  },
});
