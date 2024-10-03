import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ImageBackground,
  Animated,
} from 'react-native'
import React, {useEffect, useRef} from 'react'
import Styles from '../../screens/Login/Login.style'
import {colors, commonStyles, fullHeight, fullWidth} from '../../utils/theme'
import LinearGradient from 'react-native-linear-gradient'
import PrimaryText from './PrimaryText'
import {RouteName} from '../../constants/RouteName'

const AlcheymyBook = ({navigation}) => {
  const opacity = useRef(new Animated.Value(1)).current
  useEffect(() => {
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
    )
    blink.start()

    return () => blink.stop()
  }, [opacity])
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate(RouteName.ViewSop)}
      style={[styles.card1, commonStyles.shadowElevation_2]}>
      <ImageBackground
        source={require('../../assets/images/bg2.jpg')}
        style={styles.bgImg}
        imageStyle={styles.bgImg}>
        <LinearGradient
          colors={[
            'rgba(0, 0, 0, 0.9)', // Darker on the left side
            'rgba(0, 0, 0, 0.6)', // Gradual transition
            'rgba(0, 0, 0, 0.3)',
            'transparent',
          ]}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.gradientOverlay}
        />
        <View style={styles.cardContent}>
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
              Your One Stop Access to {'\n'}CTQs, Checklists & SOP videos.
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
  )
}

export default AlcheymyBook

const styles = StyleSheet.create({
  card1: {
    width: fullWidth * 0.9,
    borderRadius: 8,

    alignSelf: 'center',
    overflow: 'hidden',
    marginTop: 8,
    marginTop: 16,
  },
  cardContent: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  bgImg: {
    objectFit: 'cover',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },

  bgImgs: {
    height: fullHeight * 0.16,
  },
  imgs: {
    width: fullWidth * 0.6,

    objectFit: 'contain',
    alignSelf: 'center',
    marginVertical: 12,
  },
})
