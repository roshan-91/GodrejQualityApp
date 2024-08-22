import {StyleSheet, Image, View, TouchableOpacity} from 'react-native';
import React from 'react';
import SafeView from '../../components/UI/SafeView';
import PrimaryText from '../../components/UI/PrimaryText';
import Header from '../../components/UI/Header';
import {colors, commonStyles} from '../../utils/theme';
import {useSelector} from 'react-redux';
import Enums from '../../constants/Enums';
import { RouteName } from '../../constants/RouteName';

const Profile = ({navigation}) => {
  const SessionData = useSelector(state => state.Session);
  


  return (
    <SafeView styles={styles.root}>
      <Header title={'Profile'} />
      <View style={[styles.mainContent, commonStyles.shadowElevation_5]}>
        <View style={[styles.profileSection]}>
          <View style={[{paddingRight: 24}]}>
            <Image
              source={require('../../assets/images/profile.png')}
              style={styles.img}
            />
          </View>
          <View>
            <PrimaryText isSemiBold>{SessionData.UserName}</PrimaryText>
            <PrimaryText isSemiBold paddingTop={4}>
              {SessionData.LastLogOn}
            </PrimaryText>
          </View>
        </View>
        <View style={styles.subContent}>
          <PrimaryText>
            Id : <PrimaryText isSemiBold> {SessionData.UserId}</PrimaryText>{' '}
          </PrimaryText>
          <PrimaryText>
            Email :{' '}
            <PrimaryText isSemiBold> {SessionData.EmailAddress}</PrimaryText>{' '}
          </PrimaryText>
        </View>
      </View>
      <TouchableOpacity onPress={()=>navigation.navigate(RouteName.Map)} style={[styles.mapCard , commonStyles.shadowElevation_5]}>
        <PrimaryText isSemiBold >View current location.</PrimaryText>
        <Image
          source={require('../../assets/images/loc.png')}
          style={styles.img1}
        />
      </TouchableOpacity>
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
    flexDirection:"row",
    alignItems:"center" , 
    justifyContent:'space-between',
    borderWidth:1.2,

    padding:8,
    borderRadius:4,
    borderColor:colors.pri,
    backgroundColor: '#F0F8FF',
    paddingHorizontal:16
    
  },
  img1:{height: 20, width: 20 , objectFit:"contain"}
});
