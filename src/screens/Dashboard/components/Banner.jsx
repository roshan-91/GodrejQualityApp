import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import {RouteName} from '../../../constants/RouteName';

import AlcheymyBook from '../../../components/UI/AlchymyBook';

import {colors} from '../../../utils/theme';

const Banner = ({navigation}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const datas = [
    {
      id: 1,
      header: 'Ask Dhruv',
      firstLine: 'Your GenAI chatbot for 90+.',
      secondLine: 'Quality SOPs with instant answers!',
      btnName: 'Access Now',
      img: require('../../../assets/images/dhr.jpg'),
      routeName: RouteName.ChatBotHome,
    },
    {
      id: 2,
      header: 'Alchemy Qbook',
      firstLine: 'Your One Stop Access to ',
      secondLine: 'CTQs, Checklists & SOP videos.',
      btnName: 'Access Now',
      img: require('../../../assets/images/bg2.jpg'),
      routeName: RouteName.ViewSop,
    },
  ];
  const fullWidth = Dimensions.get('window').width;
  const handleScroll = event => {
    const pageIndex = Math.round(event.nativeEvent.contentOffset.x / fullWidth);
    setCurrentIndex(pageIndex);
  };
  return (
    <View style={{flex: 1}}>
      <FlatList
        data={datas}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => {
          return (
            <View>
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
                index === currentIndex ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default Banner;

const styles = StyleSheet.create({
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
