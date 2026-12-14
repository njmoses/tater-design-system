/**
 * BRAND TOKENS
 * Auto-generated from Figma Variables export — Brand collection
 * Do not edit directly. Re-generate from Figma when brand values change.
 */

export const brand = {
  foundations: {
    white: '#FFFFFF',
    black: '#000000',
  },

  grey: {
    100: '#FDFDFD',
    150: '#EBEBEB',
    200: '#C9C9CB',
    300: '#ADADB2',
    400: '#929298',
    500: '#77777E',
    600: '#5F5F65',
    700: '#47474C',
    800: '#303032',
    900: '#181819',
    950: '#0C0C0D',
  },

  blue: {
    100: '#E7F4FF',
    150: '#CFEAFF',
    200: '#9ED5FE',
    300: '#6EBFFE',
    400: '#3DAAFD',
    500: '#0D95FD',
    600: '#0A77CA',
    700: '#085998',
    800: '#053C65',
    900: '#031E33',
    950: '#010F19',
  },

  primary: {
    100: '#E6EDF1',
    150: '#CDDBE3',
    200: '#9BB7C7',
    300: '#6A92AC',
    400: '#386E90',
    500: '#064A74',
    600: '#053B5D',
    700: '#042C46',
    800: '#021E2E',
    900: '#064A74',
    950: '#064A74',
  },

  green: {
    100: '#EDF4F0',
    150: '#DBEAE1',
    200: '#B7D4C4',
    300: '#94BFA6',
    400: '#70A989',
    500: '#4C946B',
    600: '#3D7656',
    700: '#2E5940',
    800: '#1E3B2B',
    900: '#0F1E15',
    950: '#080F0B',
  },

  orange: {
    100: '#FFF6E7',
    150: '#FFEDCF',
    200: '#FFDC9F',
    300: '#FFCA6E',
    400: '#FFB83E',
    500: '#FFA60E',
    600: '#CC850B',
    700: '#996408',
    800: '#664306',
    900: '#332103',
    950: '#191101',
  },

  red: {
    100: '#FEEDEA',
    150: '#FDDBD4',
    200: '#FBB7A9',
    300: '#F9937F',
    400: '#F76F54',
    500: '#F54B29',
    600: '#C43C21',
    700: '#932D19',
    800: '#621E10',
    900: '#310F08',
    950: '#190804',
  },

  fonts: {
    geist: {
      family: 'Geist',
      weights: {
        light: 'Light',       // 300
        regular: 'Regular',   // 400
        medium: 'Medium',     // 500
        semiBold: 'SemiBold', // 600
        bold: 'Bold',         // 700
        extraBold: 'ExtraBold', // 800
        black: 'Black',       // 900
      },
    },
  },
} as const;

export type Brand = typeof brand;
