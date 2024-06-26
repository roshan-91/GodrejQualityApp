import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useState, useRef } from 'react';
import Video from 'react-native-video';
import Environment from '../../constants/Environment';
import { colors, commonStyles, fullWidth } from '../../utils/theme';

const VideoPlayer = ({ path }) => {
  const [showVideo, setShowVideo] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const videoRef = useRef(null);
  const videoUrl = Environment.Backend_URL_IMAGE + path.videoPath;
  const thumbnailUrl = require('../../assets/images/gdlogo.png');

  const handleBuffer = ({ isBuffering }) => {
    setIsBuffering(isBuffering);
  };

  return (
    <View style={styles.root}>
      {showVideo ? (
        <>
          <Video
            controls={true}
            source={{ uri: videoUrl }}
            style={styles.backgroundVideo}
            ref={videoRef}
            onBuffer={handleBuffer}
            onError={(error) => console.log('Error:', error)}
            resizeMode="contain"
            maxBitRate={500000}
            
          />
          {isBuffering && (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color="#fff" />
            </View>
          )}
        </>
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
    width: fullWidth * 0.9,
    borderRadius: 8,
    resizeMode: 'contain',
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 8,
  },
});
