import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import GlobalStyle, {
  neoFontFamily,
  size,
} from './../../constants/GlobalStyle.js';
import {useEffect, useState} from 'react';
import {colors, commonStyles} from '../../utils/theme.js';
import Ionicons from 'react-native-vector-icons/Ionicons.js';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons.js';
import Voice from '@react-native-voice/voice';
import {requestAudioPermission} from '../../utils/permissions.js';

function PrimaryInput({
  label,
  invalid,
  customStyle,
  textInputConfig,
  disabled = false,
  hideLabel = false,
  multiline = false,
  placeholderTextColor,
  password,
  voiceRecognitionIcon,
  voiceText,
}) {
  const inputStyles = [styles.input];
  const [showPassword, setShowPassword] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState('');
  const [result, setResults] = useState([]);

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStartHandler;
    Voice.onSpeechEnd = onSpeechEndHandler;
    Voice.onSpeechResults = onSpeechResultsHandler;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const onSpeechStartHandler = e => {};
  const onSpeechEndHandler = e => {
    setStarted(false);
  };

  const onSpeechResultsHandler = e => {
    let text = e.value[0];

    voiceText(textInputConfig?.value + text);
    setStarted(false);
  };

  const startRecording = async () => {
    await requestAudioPermission();

    setStarted(true);

    try {
      await Voice.start('en-Us');
    } catch (error) {
      console.log('error raised', error);
    }
  };

  const stopRecording = async () => {
    setStarted(false);
    try {
      await Voice.stop();
      await Voice.destroy();
    } catch (error) {
      console.log('error raised', error);
    }
  };

  return (
    <View style={[styles.inputContainer, customStyle?.container]}>
      {hideLabel === false && (
        <Text
          style={[
            styles.label,
            invalid && styles.invalidLabel,
            customStyle?.label,
          ]}>
          {label}
        </Text>
      )}
      <View style={[styles.row, commonStyles.shadowElevation_5]}>
        <View style={[{flex: 1}]}>
          <TextInput
            selectionColor="#428AF8"
            editable={!disabled}
            style={[
              inputStyles,
              customStyle?.input,
              // multiline && {maxHeight: 80},
            ]}
            placeholderTextColor={
              placeholderTextColor ? placeholderTextColor : colors.placeholder
            }
            multiline={multiline}
            secureTextEntry={password ? !showPassword : false}
            {...textInputConfig}
          />
        </View>
        {password && (
          <TouchableOpacity
            style={{position: 'absolute', bottom: 8, right: 0}}
            onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? 'eye' : 'eye-off'}
              size={24}
              color={colors.black}
            />
          </TouchableOpacity>
        )}
        {voiceRecognitionIcon && (
          <TouchableOpacity
            disabled={disabled}
            style={[styles.icon]}
            onPress={!started ? startRecording : stopRecording}>
            <MaterialIcons
              name="keyboard-voice"
              size={!started ? 22 : 28}
              color={!started ? colors.black : colors.btn}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

export default PrimaryInput;

const styles = StyleSheet.create({
  inputContainer: {
    paddingHorizontal: 5,
    borderRadius: 8,
    marginTop: 12,
  },
  label: {
    fontSize: size.size_16,
    color: colors.priText,
    paddingLeft: 4,
    fontFamily: neoFontFamily.semibold,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    alignItems: 'center',
    borderRadius: 8,
  },
  input: {
    color: colors.textGrey,
    fontFamily: neoFontFamily.semibold,
    padding: 4,
    fontSize: 14,
    width: '100%',
    minHeight: 48,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  invalidLabel: {
    color: GlobalStyle.Colors.Error,
  },
  invalidInput: {
    color: GlobalStyle.Colors.Error,
  },
  icon: {
    paddingRight: 4,
    opacity: 0.8,
  },
});
