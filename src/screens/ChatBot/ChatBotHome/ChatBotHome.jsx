import {
  Image,
  StyleSheet,
  StatusBar,
  View,
  TouchableOpacity,
  TextInput,
  Keyboard,
  ScrollView,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, {useState, useCallback, useEffect, useRef} from 'react';
import SafeView from '../../../components/UI/SafeView';
import PrimaryText from '../../../components/UI/PrimaryText';
import {colors, commonStyles} from '../../../utils/theme';
import {GiftedChat} from 'react-native-gifted-chat';
import dhruvImage from '../../../assets/images/dhruv.jpg';
import * as chatBotServices from '../../../services/ChatBot.service';
import HomeProfile from '../../../components/UI/HomeProfile';
import {useSelector} from 'react-redux';
import {v4 as uuidv4} from 'uuid';

const ChatBotHome = ({navigation}) => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const typingAnimation = useRef(new Animated.Value(0)).current;
  const SessionData = useSelector(state => state.Session);

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: `Hi ${SessionData.UserName}, I am Dhruv, you can ask me about Quality SOP. `,
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'React Native',

          avatar: dhruvImage,
        },
      },
    ]);
  }, []);

  const onSend = useCallback((messages = []) => {
    setMessages(previousMessages => {
      // Combine the new messages with previous ones
      const mergedMessages = [...previousMessages];

      messages.forEach(newMessage => {
        // Check if a message with the same _id already exists
        const existingIndex = mergedMessages.findIndex(
          message => message._id === newMessage._id,
        );

        if (existingIndex !== -1) {
          // If it exists, merge the text or other fields
          mergedMessages[existingIndex] = {
            ...mergedMessages[existingIndex],
            text: `${mergedMessages[existingIndex].text} ${newMessage.text}`.trim(), // Example: concatenate text
            createdAt: newMessage.createdAt, // Update timestamp
          };
        } else {
          // If it doesn't exist, add the new message
          mergedMessages.push(newMessage);
        }
      });

      // Sort messages by createdAt to maintain chronological order
      mergedMessages.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );

      return mergedMessages;
    });
  }, []);

  const onSendPress = async () => {
    if (inputText.length === 0) {
      return;
    }

    if (inputText.trim()) {
      const userMessage = {
        _id: Date.now().toString(),
        text: inputText.trim(),
        createdAt: new Date(),
        user: {
          _id: 1,
        },
      };
      onSend([userMessage]);
      setInputText('');
    }

    Keyboard.dismiss();
    setIsLoading(true);
    setIsTyping(true);

    Animated.loop(
      Animated.sequence([
        Animated.timing(typingAnimation, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(typingAnimation, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    try {
      const temp = await chatBotServices.senMessageApi(inputText.trim());
      const botResponseText = temp?.data ?? 'Unable to get response';
      // let botResponseText =
      //   'dsfldsafasd;f ldfskjlasdkjf asdflksadjflksajd flsdkfj;laskdj faslkdfj;lsakdfj s';

      const botMessage = await simulateTyping(botResponseText);

      // const botMessage = {
      //   _id: Math.random().toString(36).substring(7),
      //   text: temp.data ?? 'Unable to get response',
      //   createdAt: new Date(),
      //   user: {
      //     _id: 2,
      //     name: 'Dhruv',
      //     avatar: DhruvImage,
      //   },
      // };

      setIsTyping(false);
      setIsLoading(false);
      onSend([botMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateTyping = async text => {
    let currentText = '';

    // Generate a unique bot message with empty text
    const botMessage = {
      _id: uuidv4(),
      text: '',
      createdAt: new Date(),
      user: {
        _id: 2,
        name: 'Dhruv',
        avatar: dhruvImage,
      },
    };

    // Add the botMessage to the list once
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, [botMessage]),
    );

    return new Promise(resolve => {
      const interval = setInterval(() => {
        if (currentText.length < text.length) {
          // Add one character at a time to simulate typing
          currentText += text[currentText.length];

          // Update the botMessage text dynamically
          setMessages(previousMessages =>
            previousMessages.map(message =>
              message._id === botMessage._id
                ? {...message, text: currentText} // Update the text of the specific message
                : message,
            ),
          );
        } else {
          // Clear the typing interval once the full text is displayed
          clearInterval(interval);

          // Ensure the final message text is updated
          setMessages(previousMessages =>
            previousMessages.map(message =>
              message._id === botMessage._id ? {...message, text} : message,
            ),
          );

          resolve(botMessage); // Resolve the promise with the final bot message
        }
      }, 10); // Adjust typing speed here
    });
  };

  return (
    <SafeView>
      <StatusBar backgroundColor={colors.white} />
      <HomeProfile navigation={navigation} SessionData={SessionData} />
      <View style={[styles.header, commonStyles.shadowElevation_5]}>
        <Image
          style={styles.img}
          source={require('../../../assets/images/dhruv.jpg')}
        />

        <View>
          <PrimaryText isBold>Ask Dhruv</PrimaryText>
          <PrimaryText isSemiBold>
            Gen AI Virtual Assistant - Powered by{' '}
            <PrimaryText isSemiBold isColor={colors.pri}>
              GPL IT
            </PrimaryText>
          </PrimaryText>
        </View>
      </View>

      <View style={styles.main}>
        <View style={{paddingTop: 20}}>
          {/* <PrimaryText isSemiBold isCenter size_16>
            Hi, I’m{' '}
            <PrimaryText isSemiBold isCenter size_16 isColor={colors.pri}>
              Dhruv
            </PrimaryText>
          </PrimaryText> */}
          {/* <PrimaryText isCenter paddingTop={12} isSemiBold>
            A GenAI-powered Virtual Assistant, developed by in-house GPL IT
            Team.
          </PrimaryText> */}
          <TouchableOpacity>
            <PrimaryText></PrimaryText>
          </TouchableOpacity>
        </View>

        <GiftedChat
        
          scrollToBottom
          isTyping={isLoading}
          messages={messages}
          onSend={messages => onSend(messages)}
          user={{
            _id: 1,
          }}
          bottomOffset={12}
          renderInputToolbar={() => (
            <KeyboardAvoidingView
              style={[styles.bottomContainer, commonStyles.shadowElevation_5]}
              keyboardVerticalOffset={12}>
              <TextInput
              placeholderTextColor={colors.grayDark}
                placeholder="Message"
                style={styles.input}
                value={inputText}
                onChangeText={text => setInputText(text)}
              />
              <TouchableOpacity
                onPress={() => {
                  onSendPress();
                }}>
                <Image
                  source={require('../../../assets/images/send.png')}
                  style={styles.bottomImg}
                />
              </TouchableOpacity>
            </KeyboardAvoidingView>
          )}
        />
      </View>
    </SafeView>
  );
};

export default ChatBotHome;

const styles = StyleSheet.create({
  header: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  main: {
    flex: 1,
    paddingBottom: 20,
  },
  main1: {
    flex: 1,
    paddingBottom: 20,
  },
  img: {
    height: 48,
    width: 48,
    borderRadius: 56,
    // objectFit: 'contain',
    marginRight: 16,
  },
  bottomContainer: {
    backgroundColor: colors.white,

    width: '96%',
    alignSelf: 'center',

    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 46,
  },
  input: {
    flex: 1,
    color:colors.black
  },
  bottomImg: {
    height: 24,
    width: 24,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  loadingMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  loadingAvatar: {
    height: 36,
    width: 36,
  },
});
