import {StyleSheet} from 'react-native'
import GlobalStyle, {
  fullHeight,
  neoFontFamily,
  size,
} from './../../constants/GlobalStyle.js'
import {colors, fullWidth, platformIos} from '../../utils/theme.js'

const Styles = StyleSheet.create({
  gplLoginGod: {
    flexDirection: 'row',
    borderBottomColor: colors.black,
    borderBottomWidth: 2,

    alignItems: 'center',

    justifyContent: 'space-between',
  },
  nonGPLInput: {
    color: colors.black,
    fontFamily: neoFontFamily.semibold,

    width: '100%',
    marginTop: 8,
    height: 50,
    paddingLeft:8,
   
  },
  GPLInput: {
    color: colors.black,
    fontFamily: neoFontFamily.semibold,
    width:'100%',
   

  
    marginTop: 8,
    height: 50,
    paddingLeft:8,
   
  },

  root: {
    flex: 1,

    paddingTop: platformIos ? 40 : 20,
  },
  safeArea: {
    justifyContent: 'space-between',

    height: fullHeight,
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
    marginTop: 12,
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
    width: 80,
    height: 80,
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
      flex: 2,
    },
    label: {
      fontSize: 16,
      color: GlobalStyle.Colors.white,
      fontFamily: neoFontFamily.bold,
    },
    input: {
      fontSize: 14,
      color: colors.black,
      height: 32,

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

    alignItems: 'center',
  },
  gplLogin1: {
    flexDirection: 'row',
    borderBottomColor: colors.black,
    borderBottomWidth: 2,

    backgroundColor: GlobalStyle.Colors.Transparent,
  },
  card1: {
    width: fullWidth * 0.9,
    borderRadius: 8,

    alignSelf: 'center',
    overflow: 'hidden',
    marginTop: 8,
  },
  cardContent: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    height: 150,
  },
  bgImg: {
    objectFit: 'cover',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
})

export default Styles
