import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React, { useState, useRef } from 'react';
import Video from 'react-native-video';
import Environment from '../../constants/Environment';
import { colors, commonStyles, fullWidth } from '../../utils/theme';

const VideoPlayer = ({ path }) => {
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef(null);
  const videoUrl = Environment.Backend_URL_IMAGE + path.videoPath;
  const thumbnailUrl = require('../../assets/images/gdlogo.png');

  return (
    <View style={styles.root}>
      {showVideo ? (
        <Video
          controls={true}
          source={{ uri: videoUrl }}
          style={[styles.backgroundVideo, commonStyles.shadowElevation_2]}
          ref={videoRef}
          onBuffer={() => console.log('Buffering...')}
          onError={(error) => console.log('Error:', error)}
          resizeMode="contain"
        />
      ) : (
        <TouchableOpacity onPress={() => setShowVideo(true)}>
          <Image source={thumbnailUrl} style={styles.thumbnail} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default VideoPlayer;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignSelf: 'center',
    width: fullWidth * 0.9,
    height: 300,
    borderWidth: 0.8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.grayLight,
    backgroundColor: colors.grayDark,
  },
  backgroundVideo: {
    height: '100%',
    width: '100%',
    borderRadius: 8,
  },
  thumbnail: {
    height: 300,
    width:fullWidth * 0.9,
    borderRadius: 8,
    resizeMode: 'contain',
  },
});
