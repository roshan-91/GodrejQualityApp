import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import PrimaryText from '../../components/UI/PrimaryText';

const CommonCard = ({
 
  title,
  icon,
 
  onClick,
}) => {
  return (
    <View style={{width: '100%', justifyContent: 'center'}}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => {
          onClick();
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center' , justifyContent:'center'}}>
          <Image
            source={icon}
            style={[styles.img , {}]}
          />
         <PrimaryText size_16 paddingLeft={20} isSemiBold>{title}</PrimaryText>
        </View>
      
      </TouchableOpacity>
    </View>
  );
};

export default CommonCard;

const styles = StyleSheet.create({
  card:{
    width: '96%',
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
    marginTop:12,
  
  },
  img:{
    width: 20,
    height: 20,
    marginLeft: 10,
    objectFit:"contain"
   

  }

})