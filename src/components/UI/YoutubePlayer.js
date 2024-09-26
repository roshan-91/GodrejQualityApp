import {StyleSheet, Text, TouchableOpacity, View, Alert} from 'react-native'
import React, {useCallback, useEffect, useState} from 'react'
import YoutubePlayer from 'react-native-youtube-iframe'
import PrimaryText from './PrimaryText'

const YoutubePlayers = ({url}) => {
  const [videoId, setVideoId] = useState(null)

  function youtube_parser (url) {
    var regExp =
      /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/
    var match = url.match(regExp)
    return match && match[7].length === 11 ? match[7] : false
  }

  useEffect(() => {
    if (url) {
      const id = youtube_parser(url)
      setVideoId(id)
    }
  }, [url])

  if (url == null || url == '' || url == undefined) {
    return (
      <View>
        <PrimaryText isSemiBold isCenter paddingTop={40}>
          No Video Found
        </PrimaryText>
      </View>
    )
  }

  const onError = useCallback(error => {
    Alert.alert('Error', 'An error occurred while playing the video.')
    console.error('YouTube Player Error:', error)
  }, [])

  return (
    <TouchableOpacity style={styles.container}>
      {url && videoId ? (
        <YoutubePlayer
          style={styles.player}
          height={262}
          initialPlayerParams={{
            start: 0,
          }}
          videoId={videoId}
          onError={onError}
        />
      ) : (
        <PrimaryText isSemiBold isCenter paddingTop={20}>
          No Video Found
        </PrimaryText>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 4,

    overflow: 'hidden',
  },
  player: {},
})

export default YoutubePlayers
