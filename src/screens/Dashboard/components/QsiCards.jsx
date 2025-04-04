import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {colors} from '../../../utils/theme';
import PrimaryText from '../../../components/UI/PrimaryText';
import {RouteName} from '../../../constants/RouteName';

const QsiCards = ({navigation}) => {
  const Card = ({title, value, image, style, imageStyle, onPress}) => (
    <TouchableOpacity style={[styles.card, style]} onPress={onPress}>
      <PrimaryText isSemiBold>{title}</PrimaryText>
      <PrimaryText isSemiBold isColor={colors.green} paddingTop={4} size_10>
        {value}
      </PrimaryText>
      <Image source={image} style={[styles.cardIcon, imageStyle]} />
    </TouchableOpacity>
  );
  return (
    <View style={styles.root}>
      <View style={styles.cardContainer}>
        <Card
          title="Hey there! 👋"
          value="Let's explore QSI!"
          image={require('../../../assets/images/qsih.png')}
          style={{flex: 1}}
          imageStyle={{height: 80, width: 80}}
          onPress={() => navigation.navigate(RouteName.Qsi)}
        />

        <View style={{flex: 1, flexDirection: 'column', gap: 4}}>
          <Card
            title="Non Compliance"
            value="Top 10 NC"
            image={require('../../../assets/images/nch.png')}
            onPress={() => navigation.navigate(RouteName.Top10Nc)}
          />
          <Card
            title="PM"
            value="Visits and Defects"
            image={require('../../../assets/images/designh.png')}
            onPress={() => navigation.navigate(RouteName.PmDashBoared)}
          />
        </View>
      </View>
    </View>
  );
};

export default QsiCards;

const styles = StyleSheet.create({
  root: {
    // flex: 1,
    margin: 20,
    // backgroundColor: colors.approvedBubble,
  },
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  card: {
    margin: 2,
    padding: 4,
    borderRadius: 8,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  text1: {
    fontSize: 16,

    color: colors.gray,
    textAlign: 'center',
  },
  points: {
    marginTop: 4,
    fontSize: 20,

    color: colors.green,
  },
  cardIcon: {
    height: 40,
    width: 40,
    marginTop: 8,
  },
});
