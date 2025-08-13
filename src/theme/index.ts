export { default as colors } from './colors';
export { default as typography } from './typography';
export { default as spacing } from './spacing';
export { default as fonts } from './fonts';

// 전체 테마 객체
export const theme = {
  colors: require('./colors').default,
  typography: require('./typography').default,
  spacing: require('./spacing').default,
  fonts: require('./fonts').default,
};

export default theme;
