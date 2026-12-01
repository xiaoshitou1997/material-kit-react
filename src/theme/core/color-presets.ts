export type PresetColor = 'default' | 'cyan' | 'purple' | 'blue' | 'orange' | 'red';

export type ColorPresetItem = {
  name: PresetColor;
  label: string;
  lighter: string;
  light: string;
  main: string;
  dark: string;
  darker: string;
  contrastText: string;
};

export const primaryColorPresets: Record<PresetColor, ColorPresetItem> = {
  default: {
    name: 'default',
    label: 'Default (Mint)',
    lighter: '#C8FAD6',
    light: '#5BE49B',
    main: '#00A76F',
    dark: '#007867',
    darker: '#004B50',
    contrastText: '#FFFFFF',
  },
  cyan: {
    name: 'cyan',
    label: 'Cyan',
    lighter: '#CCF4FE',
    light: '#68CDF9',
    main: '#078DEE',
    dark: '#0351AB',
    darker: '#012970',
    contrastText: '#FFFFFF',
  },
  purple: {
    name: 'purple',
    label: 'Purple',
    lighter: '#EBD6FD',
    light: '#B985F4',
    main: '#7635DC',
    dark: '#431A9E',
    darker: '#200A65',
    contrastText: '#FFFFFF',
  },
  blue: {
    name: 'blue',
    label: 'Blue',
    lighter: '#D0ECFE',
    light: '#73BAFB',
    main: '#1877F2',
    dark: '#0C44AE',
    darker: '#042174',
    contrastText: '#FFFFFF',
  },
  orange: {
    name: 'orange',
    label: 'Orange',
    lighter: '#FEF4D6',
    light: '#FED680',
    main: '#FDA92D',
    dark: '#B66816',
    darker: '#793908',
    contrastText: '#1C252E',
  },
  red: {
    name: 'red',
    label: 'Red',
    lighter: '#FFE3D5',
    light: '#FF9882',
    main: '#FF3030',
    dark: '#B71833',
    darker: '#7A0930',
    contrastText: '#FFFFFF',
  },
};
