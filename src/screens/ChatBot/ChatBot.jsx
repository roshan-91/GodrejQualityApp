import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import SafeView from '../../components/UI/SafeView'
import Header from '../../components/UI/Header'
import PrimaryText from '../../components/UI/PrimaryText'
import { colors } from '../../utils/theme'
import { RouteName } from '../../constants/RouteName'

const ChatBot = ({navigation}) => {
  return (
    <View style={styles.root}>
     
      <Header title={"Chat with dhruv"}/>
      <View style={styles.mainContainer}>
       <Image source={require('../../assets/images/chat.jpg')} style={styles.img} />
       <TouchableOpacity style={styles.btn} onPress={()=>navigation.navigate(RouteName.ChatBotHome)}>
        <PrimaryText isWhite>Start Chat</PrimaryText>
       </TouchableOpacity>
      </View>
    </View>
  )
}

export default ChatBot

const styles = StyleSheet.create({
    root:{
        flex:1
    },
    mainContainer:{
        // padding:16 ,
        flex:1
    },
    img:{
        height:'100%',
        objectFit:"cover"
    },
    btn:{
        position:"absolute",
        width:200,
        height:44 , 
        bottom:36 , 
       
        alignSelf:"center" , 
        backgroundColor:colors.btn , 
        borderRadius:8, 
        alignItems:"center",
        justifyContent:'center'

    }
})