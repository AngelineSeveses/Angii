import { createTheme } from '@mui/material/styles'
import { color, ease, font } from './tokens'

// Spacing is a 4px grid. Only the steps 0.5 1 2 3 4 6 8 10 12 16 20 24
// (2 4 8 12 16 24 32 40 48 64 80 96px) are used across the site.
export const theme = createTheme({
  spacing: 4,
  shape: { borderRadius: 6 },
  breakpoints: {
    values: { xs: 0, sm: 640, md: 900, lg: 1200, xl: 1440 },
  },
  palette: {
    mode: 'light',
    primary: { main: color.accent, contrastText: '#FFFFFF' },
    secondary: { main: color.ink, contrastText: color.paper },
    error: { main: '#B42318' },
    text: { primary: color.ink, secondary: color.muted },
    background: { default: color.ivory, paper: color.paper },
    divider: color.rule,
  },
  typography: {
    fontFamily: font.body,
    htmlFontSize: 16,
    fontSize: 16,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    // Seven text styles in all. Headings are Geist Light with tight tracking,
    // so large type stays calm; everything you read is Inter.
    //   h1 display      44 to 96, line height 1.05 (hero only)
    //   h2 section      36/40 · 40/48 · 52/60
    //   h3 card title   24/32 · 28/36
    //   h4/h5 small     20/28
    //   lead            18/28 · 20/30, Inter Light
    //   body            16/24
    //   small/label     14/20
    h1: {
      fontFamily: font.display,
      fontWeight: 300,
      fontSize: 'clamp(2.75rem, 6.2vw, 6rem)',
      lineHeight: 1.05,
      letterSpacing: '-0.04em',
    },
    h2: {
      fontFamily: font.display,
      fontWeight: 300,
      fontSize: '2.25rem',
      lineHeight: '2.5rem',
      letterSpacing: '-0.03em',
      '@media (min-width:640px)': { fontSize: '2.5rem', lineHeight: '3rem' },
      '@media (min-width:1200px)': { fontSize: '3.25rem', lineHeight: '3.75rem' },
    },
    h3: {
      fontFamily: font.display,
      fontWeight: 400,
      fontSize: '1.5rem',
      lineHeight: '2rem',
      letterSpacing: '-0.02em',
      '@media (min-width:900px)': { fontSize: '1.75rem', lineHeight: '2.25rem' },
    },
    h4: {
      fontFamily: font.display,
      fontWeight: 400,
      fontSize: '1.25rem',
      lineHeight: '1.75rem',
      letterSpacing: '-0.01em',
    },
    h5: {
      fontFamily: font.display,
      fontWeight: 400,
      fontSize: '1.25rem',
      lineHeight: '1.75rem',
      letterSpacing: '-0.01em',
    },
    // Nothing meant to be read is set below 14px.
    subtitle1: {
      fontSize: '1.125rem',
      lineHeight: '1.75rem',
      fontWeight: 300,
      '@media (min-width:900px)': { fontSize: '1.25rem', lineHeight: '1.875rem' },
    }, // lead 18/28, 20/30
    body1: { fontSize: '1rem', lineHeight: '1.5rem' }, // 16/24
    body2: { fontSize: '0.875rem', lineHeight: '1.25rem' }, // 14/20
    // Small sentence-case labels, not shouting caps.
    overline: {
      fontFamily: font.body,
      fontSize: '0.875rem', // 14/20
      lineHeight: '1.25rem',
      fontWeight: 500,
      letterSpacing: 0,
      textTransform: 'none',
    },
    caption: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: 500, letterSpacing: 0 },
    button: { fontWeight: 500, textTransform: 'none', letterSpacing: 0 },
  },
  transitions: {
    easing: {
      easeOut: ease.out,
      easeInOut: ease.inOut,
      sharp: ease.out,
      easeIn: ease.out, // never ease-in on UI
    },
  },
  components: {
    // Leads and small labels are paragraphs, not headings (MUI's default
    // would make subtitle1 an h6 and show up in screen reader heading lists).
    MuiTypography: {
      defaultProps: {
        variantMapping: { subtitle1: 'p', subtitle2: 'p' },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: color.ivory, color: color.ink },
      },
    },
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: `2px solid ${color.accent}`, outlineOffset: 3 },
        },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0, square: true },
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          '&::before': { display: 'none' },
        },
      },
    },
  },
})
