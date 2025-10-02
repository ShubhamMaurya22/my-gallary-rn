import {responsiveHeight, responsiveWidth, responsiveFontSize} from 'react-native-responsive-dimensions'

export const normalizeWidth = (size : number) : number => {
    return responsiveWidth(size)
}

export const normalizeHeight = (size: number) : number => {
    return responsiveHeight(size)
}

export const normalizeFontSize = (size : number) : number => {

  
    return responsiveFontSize(size)
}

export const spacing = {
  horizontal: {
    xxs: normalizeWidth(1),
    xs: normalizeWidth(2),
    s: normalizeWidth(4),
    m: normalizeWidth(8),
    l: normalizeWidth(12),
    xl: normalizeWidth(20),
  },
  vertical: {
    xxs: normalizeWidth(1.2),
    xs: normalizeHeight(1.5),
    s: normalizeHeight(3),
    m: normalizeHeight(6),
    l: normalizeHeight(12),
    xl: normalizeHeight(24),
  }
};

export const fontSizes = {
  body: normalizeFontSize(2), // 16px  for 12px give 1.7
  small: normalizeFontSize(2.5), // 20px
  title: normalizeFontSize(3), //24px 
  heading: normalizeFontSize(4),//32px
  large: normalizeFontSize(4.5) //40px
};
