import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {useEffect, useState} from 'react'
import {colors} from '../../utils/theme'
import Voice from '@react-native-voice/voice'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons.js'
import {requestAudioPermission} from '../../utils/permissions'

const SpeechToText = ({disabled = true, defaultValue, onSpeechResult}) => {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStartHandler;
    Voice.onSpeechEnd = startRecording;
    Voice.onSpeechResults = onSpeechResultsHandler;
    Voice.onSpeechError = onSpeechErrorHandler; 
   

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    }
  }, []);

  

  const onSpeechErrorHandler = (e) => {
    
    setStarted(false);
  }

  const onSpeechStartHandler = (e) => {
    
    setStarted(true);
  }

 


  const onSpeechResultsHandler = (e) => { 
    let text = e.value[0];
    console.log("Speech Results: ", text);
    onSpeechResult(defaultValue + text);
    setStarted(false);
  }

  const startRecording = async () => {
    const permissionGranted = await requestAudioPermission();
    if (!permissionGranted) return;

    try {
      await Voice.start('en-US');
      setStarted(true);
    
    } catch (error) {
      console.log('Error raised:', error);
      setStarted(false);
    }
  }

  const stopRecording = async () => {
    try {
      await Voice.stop();
      await Voice.destroy();
      setStarted(false);
   
    } catch (error) {
      console.log('Error raised:', error);
      setStarted(false);
    }
  }

  return (
    <TouchableOpacity
      disabled={!disabled}
      style={[styles.icon, {opacity: disabled ? 1 : 0.6}]}
      onPress={!started ? startRecording : stopRecording}>
      <MaterialIcons
        name='keyboard-voice'
        size={22}
        color={started ? colors.Persimmon : colors.black}
      />
    </TouchableOpacity>
  )
}

export default SpeechToText

const styles = StyleSheet.create({
  icon: {
    paddingRight: 4,
  },
})
