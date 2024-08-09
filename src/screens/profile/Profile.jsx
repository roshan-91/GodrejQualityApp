import {StyleSheet, Image, View} from 'react-native';
import React from 'react';
import SafeView from '../../components/UI/SafeView';
import PrimaryText from '../../components/UI/PrimaryText';
import Header from '../../components/UI/Header';
import {colors, commonStyles} from '../../utils/theme';
import {useSelector} from 'react-redux';
import Enums from '../../constants/Enums';

const Profile = () => {
  const SessionData = useSelector(state => state.Session);
  const userTypeMap = {
    [Enums.USER_TYPE.Employee]: 'Employee',
    [Enums.USER_TYPE.CONTRACTOR]: 'Contractor',
    [Enums.USER_TYPE.AuditTeam]: 'Auditor',
    [Enums.USER_TYPE.PMC]: 'GPL / PMC',
    [Enums.USER_TYPE.QualityTeam]: 'Quality Team'
  };
  
  let userType = userTypeMap[SessionData.Category] || '---';

  const EMPLOYEE_ROLE_MAP = {
    1: 'Super Admin',
    2: 'User Admin',
    3: 'RO User',
    4: 'HO User',
    5: 'Contractor User',
    6: 'GPL / PMC User',
    7: 'External Audit',
    8: 'PD',
    9: 'RH',
    10: 'ZCEO',
    11: 'ZQH',
    12: 'Corp Audit Team',
    13: 'PM',
    14: 'SQH',
    17: 'External Audit Admin'
  };
  

  const roleId = SessionData.UserRole; 
  const roleName = EMPLOYEE_ROLE_MAP[roleId] || 'Unknown Role';
  return (
    <SafeView styles={styles.root}>
      <Header title={'Profile'} />
      <View style={[styles.mainContent , commonStyles.shadowElevation_5]}>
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
             Id        : <PrimaryText isSemiBold> {SessionData.UserId}</PrimaryText>{' '}
          </PrimaryText>
          <PrimaryText>
             Email : <PrimaryText isSemiBold> {SessionData.EmailAddress}</PrimaryText>{' '}
          </PrimaryText>
        </View>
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
    margin:16

      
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
});
