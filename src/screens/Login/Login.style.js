import {StyleSheet} from 'react-native'
import GlobalStyle, {
  fullHeight,
  neoFontFamily,
  size,
} from './../../constants/GlobalStyle.js'
import {colors, platformIos} from '../../utils/theme.js'

const Styles = StyleSheet.create({
  root: {
    flex: 1,
   
    paddingTop: platformIos ? 40 : 20,
  },
  safeArea: {
    
   justifyContent:"space-between", 

   height:fullHeight
  
  

  },
  background: {
    flex: 1,
    resizeMode: 'stretch',
    height: fullHeight * 1.6,
  },

  headerContainer: {
    paddingTop: fullHeight * 0.02,

    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    // flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    

    backgroundColor: colors.white,
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 5,
    shadowOpacity: 0.26,
    elevation: 8, 
  },
  headerImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    backgroundColor: GlobalStyle.Colors.Transparent,
    paddingTop: fullHeight * 0.2,
  
  },
  loginTitle: {
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 8,
    fontFamily: 'open-sans-bold',
    fontSize: 24,
  },
  loginButton: {
    // backgroundColor: GlobalStyle.Colors.white,
    marginTop: 20,
    borderRadius: 8,
    width: '80%',
    alignSelf: 'center',
    paddingVertical: 8,

    opacity: 4,
  },
  inputStyles: {
    container: {
      marginBottom: 8,
      marginTop: 8,
      paddingTop: 4,
      borderBottomColor: GlobalStyle.Colors.Primary,
      borderWidth: 0,
      flex: 2,
    },
    label: {
      fontSize: 39,
      color: GlobalStyle.Colors.white,
      fontFamily: neoFontFamily.semibold,
    },
    input: {
      fontSize: 16,
      color: GlobalStyle.Colors.Primary,
      borderColor: GlobalStyle.Colors.Primary,
      fontFamily: neoFontFamily.semibold,
    },
  },
  inputStyles1: {
    container: {
      // marginBottom: 4,
      // marginTop: 8,
      paddingTop: 0,
      //   borderBottomColor: GlobalStyle.Colors.Primary,

      flex: 2,
      // backgroundColor: GlobalStyle.Colors.Transparent,
    },
    label: {
      fontSize: 16,
      color: GlobalStyle.Colors.white,
      fontFamily: neoFontFamily.bold,
    },
    input: {
      fontSize: 16,
      color: colors.black,
      height: 40,

      fontFamily: neoFontFamily.semibold,
      borderBottomWidth: 1.4,
      borderColor: GlobalStyle.Colors.Transparent,
      backgroundColor: colors.transparent,
      shadowColor: colors.transparent,
      shadowOffset: {width: 0, height: 0},
      shadowOpacity: 0.0,
      shadowRadius: 0,

      elevation: 0,
    },
  },
  passwordChangeContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  forgotPassword: {
    // color: GlobalStyle.Colors.white,
    margin: 4,
    marginTop: 20,
    borderBottomColor: GlobalStyle.Colors.Accent,
    borderBottomWidth: 1,
    // fontFamily: 'open-sans',
    fontSize: 16,
  },
  card: {
    borderWidth: 1,
    padding: 4,
    width: '86%',
    alignSelf: 'center',
    borderRadius: 8,
    paddingLeft: 16,
    paddingVertical: 8,
    marginTop: 20,
    flexDirection: 'row',
  },
  text: {
    alignSelf: 'center',
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    paddingBottom: 12,
  },
  gplLogin: {
    flexDirection: 'row',
    borderBottomColor: colors.black,
    borderBottomWidth: 2,
    backgroundColor: GlobalStyle.Colors.Transparent,
    // paddingTop: 4,
  },
  gplLogin1: {
    flexDirection: 'row',
    borderBottomColor: colors.black,
    borderBottomWidth: 2,
    backgroundColor: GlobalStyle.Colors.Transparent,
  },
  // iosRoot:{
  //   paddingTop:40

  // }
})

export default Styles
