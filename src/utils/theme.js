/* eslint-disable no-undef */
import {StyleSheet, Dimensions, Platform} from 'react-native';
import MaterialColors from '../utils/material-colors.json';
let windowSize = ({height, width} = Dimensions.get('window'));

//400 equals one point
const baseRatioDefine = 400;

//size ratio value
export const sizeRatio = windowSize.width / baseRatioDefine;
export const platformIos = Platform.OS == 'ios';
export const platformAndroid = Platform.OS == 'android';
export const fullHeight = windowSize.height;
export const fullWidth = windowSize.width;

//color
export const colors = {
  transparent: 'transparent',

  material: MaterialColors,

  pri: '#BB1160',
  priLight: '#67CFBF',
  priDark: '#00766c',

  sec: '#4D4D4F',
  secLight: '#b2fef7',
  secDark: '#4f9a94',

  white: '#ffffff',
  black: '#212121',

  warning: '#FAFA33',
  error: '#ef5350',
  info: '#57A8E0',

  cadmiumRed: '#D22B2B',
  Persimmon: '#F28C28',

  gray: '#B5B5B5',
  grayLight: '#F5F5F5',
  grayDark: '#999999',

  lightGray: '#cfd8dc',

  priText: '#1F1F1F',
  textSec: '#707070',
  placeholder: '#6E6E6E',

  lightPink: '#F7D0D0',

  activeItem: '#1C00ff00',
  inactive_item: '#737373',

  textSecDark: '#8B8B8B',
  textGrey: '#939393',

  blue_grey_50: '#eceff1',
  blue_grey_100: '#cfd8dc',
  blue_grey_200: '#b0bec5',
  blue_grey_300: '#90a4ae',

  default_input_field: '#e8f5e9',
  disabled_input_field: '#F5F5F5',
  btn_disabled: '#bdbdbd',

  gradient_start: '#FFFFFF',
  gradient_end: '#FFFFFF',

  black: '#363636',
  white: '#FFFFFF',
  bg: '#EDF2F9',

  light_blue: '#e1f5fe',

  red_400: '#ef5350',

  grey_800: '#424242',

  green: '#77BC3B',
  green_50: '#e8f5e9',
  green_300: '#81c784',
  green_500: '#4caf50',
  green_600: '#43a047',
  green_700: '#388e3c',
  green_800: '#2e7d32',

  yellow_600: '#fdd835',
  yellow_700: '#fbc02d',

  red_50: '#ffebee',
  red_100: '#ffcdd2',
  red_200: '#ef9a9a',
  red_300: '#e57373',
  red_400: '#ef5350',
  red_500: '#f44336',

  amber_400: '#ffca28',

  app_bg: '#FFFBFD',

  approvedBubble: '#e8f5e9',
  rejectedBubble: '#ffebee',

  blue: '#023e8a',
  draft: '#e3f2fd', //'#12A8C4',
  pending: '#fff9c4', //'#ffdd57',
  approved: '#8bc34a', // '#e8f5e9',
  rejected: '#ff3860', //'#ffebee', //'#ff3860', //#e9504b
  btn: '#57A8E0',
  historyBtn: '#847BC9',

  STATUS_COLORS: {
    DRAFT: '#D3D3D3', // Light Grey
    COMPLIANCE: '#007BFF', // Blue
    APPROVED: '#28A745', // Green
    REJECT: '#DC3545', // Red
    FIX: '#FFC107', // Yellow
  },
};

export const sizes = {
  spaceMd: 20 * sizeRatio,
  spaceLg: 30 * sizeRatio,
  spaceSuperLg: 40 * sizeRatio,
  spaceSm: 10 * sizeRatio,
  spaceTiny: 5 * sizeRatio,

  fontSm: 12 * sizeRatio,
  fontMd: 18 * sizeRatio,
  fontLg: 20 * sizeRatio,
  fontUperLg: 30 * sizeRatio,
  fontSuperLg: 36 * sizeRatio,

  font_10: 10,
  font_12: 12,
  font_14: 14,
  font_16: 16,
  font_18: 18,
  font_20: 20,
  font_24: 24,
  font_34: 34,

  radiusMd: 4 * sizeRatio,
  radiusLg: 8 * sizeRatio,
  radiusSm: 2 * sizeRatio,
  radiusFull: 100,

  wW: windowSize.width,
  wH: windowSize.height,
};

export const customFont = {
  black: 'Poppins-Black',
  blackItalic: 'Poppins-BlackItalic',
  bold: 'Poppins-Bold',
  boldItalic: 'Poppins-BoldItalic',
  italic: 'Poppins-Italic',
  light: 'Poppins-Light',
  lightItalic: 'Poppins-LightItalic',
  medium: 'Poppins-Medium',
  mediumItalic: 'Poppins-MediumItalic',
  regular: 'Poppins-Regular',
  thin: 'Poppins-Thin',
  thinItalic: 'Poppins-ThinItalic',
};

//general stylesheet rules
export const commonStyles = StyleSheet.create({
  shadowElevation_2: {
    shadowColor: colors.black, //Shadow related are only for iOS
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 2,
    shadowOpacity: 0.26,
    elevation: 2, //Only for Android
  },

  shadowElevation_5: {
    shadowColor: colors.black, //Shadow related are only for iOS
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 5,
    shadowOpacity: 0.26,
    elevation: 5,
  },

  cardSection: {
    flex: 1,
    backgroundColor: MaterialColors.grey[100],
    paddingLeft: 12,
    paddingRight: 12,
    borderRadius: 8,
    marginTop: 8,
    ...Platform.select({
      ios: {
        paddingTop: 12,
        paddingBottom: 12,
      },
    }),
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 6,
    shadowOpacity: 0.26,
    elevation: 5,
  },

  snack: {
    backgroundColor: MaterialColors.grey[900],
    left: 0,
    right: 0,
    margin: 0,
  },

  authCard: {
    borderRadius: 10,
    marginStart: 24,
    marginEnd: 24,
    paddingStart: 10,
    paddingEnd: 10,
    paddingBottom: 25,
    paddingTop: 20,
  },

  authTitle: {
    fontSize: 24,
    fontFamily: customFont.regular,
    color: colors.sec,
    paddingStart: 10,
  },

  inputContainerStyle: {
    borderBottomWidth: 1.2,
    borderBottomColor: colors.pri,
    marginStart: 0,
    marginEnd: 0,
  },

  inputStyle: {
    fontSize: sizes.font_14,
    paddingStart: 0,
    paddingEnd: 0,
    paddingTop: 0,
    paddingBottom: 0,
    fontFamily: customFont.regular,
  },

  inputLabelStyle: {
    color: colors.sec,
    fontSize: sizes.font_14,
    fontFamily: customFont.bold,
  },

  inputErrorStyle: {
    color: colors.material.red[500],
    fontFamily: customFont.regular,
  },
});
