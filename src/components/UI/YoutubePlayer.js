import {StyleSheet, Text, TouchableOpacity, View, Alert} from 'react-native'
import React, {useCallback, useEffect, useState} from 'react'
// import YoutubePlayer from 'react-native-youtube-iframe'
import PrimaryText from './PrimaryText'

const YoutubePlayers = () => {
  let url = 'https://youtu.be/Vb4qfhRaBTs?si=_spUbJ8zae4evTp-'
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

  const [playing, setPlaying] = useState(false)

  const onStateChange = useCallback(state => {
    if (state === 'ended') {
      setPlaying(false)
      Alert.alert('Video has finished playing!')
    }
  }, [])

  const togglePlaying = useCallback(() => {
    setPlaying(prev => !prev)
  }, [])

  if (url == null || url == '' || url == undefined) {
    return (
      <View>
        <PrimaryText isSemiBold isCenter paddingBottom={40}>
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
      {/* {url && videoId && (
        <YoutubePlayer
          style={styles.player}
          height={262}
          initialPlayerParams={{
            start: 0,
          }}
          play={playing}
          videoId={videoId}
          onChangeState={onStateChange}
          onError={onError}
        />
      )} */}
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
