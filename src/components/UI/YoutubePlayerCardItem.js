import {StyleSheet, View, Alert, Dimensions, FlatList} from 'react-native'
import React, {useCallback} from 'react'
import YoutubePlayer from 'react-native-youtube-iframe'
import PrimaryText from './PrimaryText'
import {colors} from '../../utils/theme'

const {width: screenWidth} = Dimensions.get('window')

export const SLIDER_WIDTH = screenWidth
export const ITEM_WIDTH = Math.round(SLIDER_WIDTH * 0.8)

const YoutubePlayersCardItem = ({data}) => {
  const youtube_parser = url => {
    const regExp =
      /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[7].length === 11 ? match[7] : false
  }

  const onError = useCallback(error => {
    Alert.alert('Error', 'An error occurred while playing the video.')
    console.error('YouTube Player Error:', error)
  }, [])

  const renderItem = ({item, index}) => {
    const videoId = youtube_parser(item)
    if (!videoId) {
      return <PrimaryText>No Video Found</PrimaryText>
    }

    return (
      <View style={styles.carouselItemContainer}>
        <PrimaryText isSemiBold paddingBottom={4}>
          No. {index + 1}
        </PrimaryText>
        <YoutubePlayer
          style={styles.player}
          height={200}
          initialPlayerParams={{start: 0  }}
          videoId={videoId}
          onError={onError}
          
        />
      </View>
    )
  }

  if (data.length === 1) {
    const singleVideoId = youtube_parser(data[0])
    return (
      <View style={styles.carouselItemContainer}>
        {singleVideoId ? (
          <YoutubePlayer
            style={styles.player}
            height={200}
            initialPlayerParams={{start: 0}}
            videoId={singleVideoId}
            onError={onError}
          />
        ) : (
          <PrimaryText>No Video Found</PrimaryText>
        )}
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => `youtube-video-${index}`}
        showsHorizontalScrollIndicator={false}
        snapToAlignment='center'
        pagingEnabled
        decelerationRate='fast'
        snapToInterval={ITEM_WIDTH}
        contentContainerStyle={{paddingHorizontal: 0}}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,

    padding: 8,
    borderRadius: 4,
    borderColor: colors.grayDark,
    paddingVertical: 40,
  },
  carouselItemContainer: {
    width: ITEM_WIDTH,
    alignSelf: 'center',

    justifyContent: 'center',
  },
  player: {
    width: ITEM_WIDTH,
    alignSelf: 'center',
  },
})

export default YoutubePlayersCardItem
