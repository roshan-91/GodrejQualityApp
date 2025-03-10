import {colors} from '../../utils/theme';

export const qsiColrs = {
  good: {bg: '#D4EDDA', text: colors.green},
  medium: {bg: '#FAFAD2', text: '#DAA520'}, // Darker khaki
  danger: {bg: '#FFE3E3', text: colors.pri},
};

export const getInputStatus = (value, isText = false) => {
  if (value > 4.5) return isText ? qsiColrs.good.text : qsiColrs.good.bg;
  if (value >= 3.5) return isText ? qsiColrs.medium.text : qsiColrs.medium.bg;
  return isText ? qsiColrs.danger.text : qsiColrs.danger.bg;
};

export const getOutputStatus = (value, isText = false) => {
  if (value > 4.4) return isText ? qsiColrs.good.text : qsiColrs.good.bg;
  if (value >= 3.33) return isText ? qsiColrs.medium.text : qsiColrs.medium.bg;
  return isText ? qsiColrs.danger.text : qsiColrs.danger.bg;
};
