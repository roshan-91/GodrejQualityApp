import { StyleSheet } from 'react-native';
import GlobalStyle, {
  fullHeight,
  neoFontFamily,
  size,
} from './../../constants/GlobalStyle.js';
import { colors, fullWidth, platformIos } from '../../utils/theme.js';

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
    paddingLeft: 8,
  },
  GPLInput: {
    color: colors.black,
    fontFamily: neoFontFamily.semibold,
    width: '100%',

    marginTop: 8,
    height: 50,
    paddingLeft: 8,
  },

  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  safeArea: {
    justifyContent: 'space-between',

    height: fullHeight - fullHeight * 0.2,
    paddingHorizontal: 16,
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
    borderRadius: 4,
    width: '60%',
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
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.0,
      shadowRadius: 0,

      elevation: 0,
    },
  },
  passwordChangeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  forgotPassword: {
    margin: 4,
    marginTop: 12,

    fontSize: 14,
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
    marginTop: 16,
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

  bgImgs: {
    height: fullHeight * 0.16,
  },
  imgs: {
    width: fullWidth * 0.6,
    height: 40,
    objectFit: 'contain',
    alignSelf: 'center',
    marginVertical: 12,
  },
  microsoftLogin: {
    width: '60%',

    alignSelf: 'center',
    padding: 8,
    borderRadius: 4,
    margin: 12,

    flexDirection: 'row',

    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.btn

  },
  imgMicro: { objectFit: 'contain', height: 20, width: 20, marginRight: 12 },
});

export default Styles;
