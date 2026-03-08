import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font, Svg, Path } from '@react-pdf/renderer';
import { ResumeData } from '../types';

// Register fonts with Turkish character support (Latin Extended subset)
// Using @fontsource via jsDelivr for reliable WOFF files with correct subsets

// Helper to register font families
const registerFontFamily = (family: string, fonts: any[]) => {
  Font.register({ family, fonts });
};

// Roboto
registerFontFamily('Roboto', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/roboto/files/roboto-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/roboto/files/roboto-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/roboto/files/roboto-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/roboto/files/roboto-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Playfair Display
registerFontFamily('Playfair Display', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/playfair-display/files/playfair-display-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/playfair-display/files/playfair-display-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/playfair-display/files/playfair-display-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/playfair-display/files/playfair-display-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Merriweather
registerFontFamily('Merriweather', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/merriweather/files/merriweather-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/merriweather/files/merriweather-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/merriweather/files/merriweather-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/merriweather/files/merriweather-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Lora
registerFontFamily('Lora', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/lora/files/lora-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/lora/files/lora-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/lora/files/lora-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/lora/files/lora-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Bitter
registerFontFamily('Bitter', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/bitter/files/bitter-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/bitter/files/bitter-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/bitter/files/bitter-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/bitter/files/bitter-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Inter
registerFontFamily('Inter', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inter/files/inter-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inter/files/inter-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inter/files/inter-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inter/files/inter-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Open Sans
registerFontFamily('Open Sans', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/open-sans/files/open-sans-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/open-sans/files/open-sans-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/open-sans/files/open-sans-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/open-sans/files/open-sans-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Lato
registerFontFamily('Lato', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/lato/files/lato-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/lato/files/lato-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/lato/files/lato-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/lato/files/lato-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Montserrat
registerFontFamily('Montserrat', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/montserrat/files/montserrat-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/montserrat/files/montserrat-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/montserrat/files/montserrat-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/montserrat/files/montserrat-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Oswald
registerFontFamily('Oswald', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/oswald/files/oswald-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/oswald/files/oswald-latin-ext-700-normal.woff', fontWeight: 'bold' },
  // Oswald doesn't have italic, so we map normal to italic to prevent crashes
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/oswald/files/oswald-latin-ext-400-normal.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/oswald/files/oswald-latin-ext-700-normal.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Raleway
registerFontFamily('Raleway', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/raleway/files/raleway-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/raleway/files/raleway-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/raleway/files/raleway-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/raleway/files/raleway-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Poppins
registerFontFamily('Poppins', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/poppins/files/poppins-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/poppins/files/poppins-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/poppins/files/poppins-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/poppins/files/poppins-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Nunito
registerFontFamily('Nunito', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/nunito/files/nunito-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/nunito/files/nunito-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/nunito/files/nunito-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/nunito/files/nunito-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Source Sans Pro
registerFontFamily('Source Sans Pro', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/source-sans-pro/files/source-sans-pro-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/source-sans-pro/files/source-sans-pro-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/source-sans-pro/files/source-sans-pro-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/source-sans-pro/files/source-sans-pro-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// JetBrains Mono
registerFontFamily('JetBrains Mono', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Fira Code
registerFontFamily('Fira Code', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/fira-code/files/fira-code-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/fira-code/files/fira-code-latin-ext-700-normal.woff', fontWeight: 'bold' },
  // Fira Code doesn't have italic, so we map normal to italic to prevent crashes
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/fira-code/files/fira-code-latin-ext-400-normal.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/fira-code/files/fira-code-latin-ext-700-normal.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Inconsolata
registerFontFamily('Inconsolata', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inconsolata/files/inconsolata-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inconsolata/files/inconsolata-latin-ext-700-normal.woff', fontWeight: 'bold' },
  // Inconsolata doesn't have italic in standard set, so we map normal to italic to prevent crashes
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inconsolata/files/inconsolata-latin-ext-400-normal.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/inconsolata/files/inconsolata-latin-ext-700-normal.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Tinos
registerFontFamily('Tinos', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/tinos/files/tinos-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/tinos/files/tinos-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/tinos/files/tinos-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/tinos/files/tinos-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

// Arimo
registerFontFamily('Arimo', [
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/arimo/files/arimo-latin-ext-400-normal.woff', fontWeight: 'normal' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/arimo/files/arimo-latin-ext-700-normal.woff', fontWeight: 'bold' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/arimo/files/arimo-latin-ext-400-italic.woff', fontStyle: 'italic' },
  { src: 'https://cdn.jsdelivr.net/npm/@fontsource/arimo/files/arimo-latin-ext-700-italic.woff', fontWeight: 'bold', fontStyle: 'italic' }
]);

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 11,
    lineHeight: 1.5,
    fontFamily: 'Roboto', // Default fallback
  },
  header: {
    marginBottom: 20,
    textAlign: 'center',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  location: {
    fontSize: 10,
    marginBottom: 5,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 10,
    fontSize: 10,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    marginBottom: 5,
    paddingBottom: 2,
  },
  sectionContent: {
    marginLeft: 0,
  },
  bulletList: {
    marginLeft: 10,
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  bulletPoint: {
    width: 10,
    fontSize: 10,
  },
  bulletText: {
    flex: 1,
    textAlign: 'justify',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 2,
  },
  bold: {
    fontWeight: 'bold',
  },
  italic: {
    fontStyle: 'italic',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '25%', // 4 columns
    flexDirection: 'row',
    marginBottom: 2,
  },
  icon: {
    width: 10,
    height: 10,
    marginRight: 4,
  },
});

// Map user selected fonts to PDF fonts
const getFontFamily = (font: string) => {
  switch (font) {
    case 'sans': return 'Inter';
    case 'arial': return 'Arimo'; // Arial alternative
    case 'arimo': return 'Arimo';
    case 'calibri': return 'Open Sans'; // Calibri alternative
    case 'roboto': return 'Roboto';
    case 'opensans': return 'Open Sans';
    case 'lato': return 'Lato';
    case 'montserrat': return 'Montserrat';
    case 'oswald': return 'Oswald';
    case 'raleway': return 'Raleway';
    case 'poppins': return 'Poppins';
    case 'nunito': return 'Nunito';
    case 'sourcesans': return 'Source Sans Pro';
    
    case 'mono': return 'JetBrains Mono';
    case 'firacode': return 'Fira Code';
    case 'inconsolata': return 'Inconsolata';
    
    case 'serif': return 'Tinos'; // Times New Roman alternative
    case 'tinos': return 'Tinos';
    case 'georgia': return 'Tinos'; // Fallback to Tinos for now
    case 'merriweather': return 'Merriweather';
    case 'playfair': return 'Playfair Display';
    case 'lora': return 'Lora';
    case 'bitter': return 'Bitter';
    
    default: return 'Tinos';
  }
};

// Icons as SVG components for React-PDF
interface IconProps {
  size?: number;
  style?: any;
}

const PhoneIcon = ({ size = 10, style }: IconProps) => (
  <Svg viewBox="0 0 24 24" style={[{ width: size, height: size }, style]}>
    <Path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      stroke="black"
      strokeWidth={2}
      fill="none"
    />
  </Svg>
);

const MailIcon = ({ size = 10, style }: IconProps) => (
  <Svg viewBox="0 0 24 24" style={[{ width: size, height: size }, style]}>
    <Path
      d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
      stroke="black"
      strokeWidth={2}
      fill="none"
    />
    <Path d="M22 6l-10 7L2 6" stroke="black" strokeWidth={2} fill="none" />
  </Svg>
);

const LinkedinIcon = ({ size = 10, style }: IconProps) => (
  <Svg viewBox="0 0 24 24" style={[{ width: size, height: size }, style]}>
    <Path
      d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
      stroke="black"
      strokeWidth={2}
      fill="none"
    />
    <Path d="M2 9h4v12H2z" stroke="black" strokeWidth={2} fill="none" />
    <Path d="M4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" stroke="black" strokeWidth={2} fill="none" />
  </Svg>
);

const GlobeIcon = ({ size = 10, style }: IconProps) => (
  <Svg viewBox="0 0 24 24" style={[{ width: size, height: size }, style]}>
    <Path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" stroke="black" strokeWidth={2} fill="none" />
    <Path d="M2 12h20" stroke="black" strokeWidth={2} fill="none" />
    <Path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="black" strokeWidth={2} fill="none" />
  </Svg>
);

const GithubIcon = ({ size = 10, style }: IconProps) => (
  <Svg viewBox="0 0 24 24" style={[{ width: size, height: size }, style]}>
    <Path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" stroke="black" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TwitterIcon = ({ size = 10, style }: IconProps) => (
  <Svg viewBox="0 0 24 24" style={[{ width: size, height: size }, style]}>
    <Path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" stroke="black" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const getPdfIcon = (iconName: string, size: number = 10, style?: any) => {
  switch (iconName) {
    case 'github': return <GithubIcon size={size} style={style} />;
    case 'linkedin': return <LinkedinIcon size={size} style={style} />;
    case 'twitter': return <TwitterIcon size={size} style={style} />;
    case 'phone': return <PhoneIcon size={size} style={style} />;
    case 'mail': return <MailIcon size={size} style={style} />;
    case 'globe':
    default: return <GlobeIcon size={size} style={style} />;
  }
};

interface ResumePdfProps {
  data: ResumeData;
}

export const ResumePdf: React.FC<ResumePdfProps> = ({ data }) => {
  const fontFamily = getFontFamily(data.font);
  
  // Dynamic styles based on user preferences
  const dynamicStyles = StyleSheet.create({
    page: {
      fontFamily: fontFamily,
    },
    header: {
      marginBottom: `${data.spacing?.headerBottom ?? 5}mm`,
      alignItems: (data.personalInfo.headerAlign || 'center') === 'center' ? 'center' : 
                  (data.personalInfo.headerAlign === 'right' ? 'flex-end' : 'flex-start'),
    },
    name: {
      fontSize: data.fontSizes.name,
      lineHeight: 1.2,
    },
    sectionTitle: {
      fontSize: data.fontSizes.headings,
      marginBottom: `${data.spacing?.titleBottom ?? 2}mm`,
      lineHeight: 1.2,
    },
    subheading: {
      fontSize: data.fontSizes.subheadings,
      lineHeight: 1.2,
    },
    body: {
      fontSize: data.fontSizes.body,
      lineHeight: 1.4,
    },
    section: {
      marginBottom: `${data.spacing?.section ?? 10}mm`,
    },
    item: {
      marginBottom: `${data.spacing?.item ?? 2}mm`,
    },
    bullet: {
      marginBottom: `${data.spacing?.bullet ?? 1}mm`,
    },
    contactRow: {
      flexDirection: 'row',
      justifyContent: (data.personalInfo.headerAlign || 'center') === 'center' ? 'center' : 
                     (data.personalInfo.headerAlign === 'right' ? 'flex-end' : 'flex-start'),
      flexWrap: 'wrap',
      gap: `${data.spacing?.contactGap ?? 4}mm`,
      marginTop: '2mm',
    },
    // New container styles
    nameContainer: {
      marginBottom: `${data.spacing?.nameBottom ?? 2}mm`,
    },
    locationContainer: {
      marginBottom: '1mm',
    },
  });

  return (
    <Document>
      <Page size="A4" style={[styles.page, dynamicStyles.page]}>
        {/* Header */}
        <View style={dynamicStyles.header}>
          <View style={dynamicStyles.nameContainer}>
            <Text style={[styles.name, dynamicStyles.name]}>
              {data.personalInfo.fullName.toLocaleUpperCase('tr-TR')}
            </Text>
          </View>
          
          <View style={dynamicStyles.locationContainer}>
            <Text style={[styles.location, dynamicStyles.body]}>{data.personalInfo.location}</Text>
          </View>
          
          <View style={[dynamicStyles.contactRow, dynamicStyles.body]}>
            {data.personalInfo.phone && (
              <View style={styles.contactItem}>
                <PhoneIcon size={data.fontSizes.body} style={{ marginRight: 4 }} />
                <Text>{data.personalInfo.phone}</Text>
              </View>
            )}
            {data.personalInfo.email && (
              <View style={styles.contactItem}>
                <MailIcon size={data.fontSizes.body} style={{ marginRight: 4 }} />
                <Text>{data.personalInfo.email}</Text>
              </View>
            )}
            {data.personalInfo.linkedin && (
              <View style={styles.contactItem}>
                <LinkedinIcon size={data.fontSizes.body} style={{ marginRight: 4 }} />
                <Text>{data.personalInfo.linkedin.replace(/^https?:\/\//, '')}</Text>
              </View>
            )}
            {data.personalInfo.portfolio && (
              <View style={styles.contactItem}>
                <GlobeIcon size={data.fontSizes.body} style={{ marginRight: 4 }} />
                <Text>Portfolio</Text>
              </View>
            )}
            {data.personalInfo.customFields?.map((field, index) => (
              <View key={index} style={styles.contactItem}>
                {getPdfIcon(field.icon, data.fontSizes.body, { marginRight: 4 })}
                <Text>{field.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Dynamic Sections */}
        {data.sectionOrder.map((section) => {
          const title = data.sectionTitles?.[section] || section;
          const showBullets = data.sectionSettings?.[section]?.showBulletPoints ?? true;
          const isVisible = data.sectionSettings?.[section]?.isVisible ?? true;

          if (!isVisible) return null;

          // Check if it's a custom section
          const customSection = data.customSections?.find(s => s.id === section);
          if (customSection) {
            return (
              <View key={section} style={dynamicStyles.section}>
                <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>{title}</Text>
                <View style={styles.bulletList}>
                  {customSection.items.map((item, index) => (
                    <View key={index} style={[styles.bulletItem, dynamicStyles.bullet]}>
                      {showBullets && <Text style={[styles.bulletPoint, dynamicStyles.body]}>•</Text>}
                      <Text style={[styles.bulletText, dynamicStyles.body]}>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>
            );
          }

          switch (section) {
            case 'summary':
              return data.summary.length > 0 && (
                <View key="summary" style={dynamicStyles.section}>
                  <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>{title}</Text>
                  <View style={styles.bulletList}>
                    {data.summary.map((item, index) => (
                      <View key={index} style={[styles.bulletItem, dynamicStyles.bullet]}>
                        {showBullets && <Text style={[styles.bulletPoint, dynamicStyles.body]}>•</Text>}
                        <Text style={[styles.bulletText, dynamicStyles.body]}>{item}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              );

            case 'coursework':
              return data.coursework.length > 0 && (
                <View key="coursework" style={dynamicStyles.section}>
                  <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>{title}</Text>
                  <View style={styles.grid}>
                    {data.coursework.map((item, index) => (
                      <View key={index} style={[styles.gridItem, dynamicStyles.bullet]}>
                        {showBullets && <Text style={[styles.bulletPoint, dynamicStyles.body]}>•</Text>}
                        <Text style={[dynamicStyles.body, { flex: 1 }]}>{item}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              );

            case 'experience':
              return data.experience.length > 0 && (
                <View key="experience" style={dynamicStyles.section}>
                  <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>{title}</Text>
                  {data.experience.map((exp) => (
                    <View key={exp.id} style={dynamicStyles.item} wrap={false}>
                      <View style={styles.row}>
                        <View style={{ flexDirection: 'row' }}>
                          <Text style={[dynamicStyles.subheading, styles.bold]}>{exp.company}</Text>
                          <Text style={dynamicStyles.subheading}> - </Text>
                          <Text style={[dynamicStyles.subheading, styles.italic]}>{exp.role}</Text>
                        </View>
                        <Text style={[dynamicStyles.body, styles.bold]}>{exp.startDate} – {exp.endDate}</Text>
                      </View>
                      <View style={styles.bulletList}>
                        {exp.description.map((desc, i) => (
                          <View key={i} style={[styles.bulletItem, dynamicStyles.bullet]}>
                            {showBullets && <Text style={[styles.bulletPoint, dynamicStyles.body]}>•</Text>}
                            <Text style={[styles.bulletText, dynamicStyles.body]}>{desc}</Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  ))}
                </View>
              );

            case 'projects':
              return data.projects.length > 0 && (
                <View key="projects" style={dynamicStyles.section}>
                  <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>{title}</Text>
                  {data.projects.map((project) => (
                    <View key={project.id} style={dynamicStyles.item} wrap={false}>
                      <View style={styles.row}>
                        <View style={{ flexDirection: 'row' }}>
                          <Text style={[dynamicStyles.subheading, styles.bold]}>{project.title}</Text>
                          {project.technologies && (
                            <Text style={[dynamicStyles.subheading, styles.italic, { color: '#374151' }]}> | {project.technologies}</Text>
                          )}
                        </View>
                        <Text style={[dynamicStyles.body, styles.bold]}>
                          {project.startDate} {project.endDate ? `– ${project.endDate}` : ''}
                        </Text>
                      </View>
                      <View style={styles.bulletList}>
                        {project.description.map((desc, i) => (
                          <View key={i} style={[styles.bulletItem, dynamicStyles.bullet]}>
                            {showBullets && <Text style={[styles.bulletPoint, dynamicStyles.body]}>•</Text>}
                            <Text style={[styles.bulletText, dynamicStyles.body]}>{desc}</Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  ))}
                </View>
              );

            case 'skills':
              return data.skills.length > 0 && (
                <View key="skills" style={dynamicStyles.section}>
                  <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>{title}</Text>
                  <View>
                    {data.skills.map((skillGroup, index) => (
                      <View key={index} style={{ flexDirection: 'row', marginBottom: data.spacing?.bullet || 1 }} wrap={false}>
                        <Text style={[dynamicStyles.body, styles.bold, { width: 150 }]}>{skillGroup.category}:</Text>
                        <Text style={[dynamicStyles.body, { flex: 1 }]}>{skillGroup.items}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              );

            case 'education':
              return data.education.length > 0 && (
                <View key="education" style={dynamicStyles.section}>
                  <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>{title}</Text>
                  {data.education.map((edu) => (
                    <View key={edu.id} style={dynamicStyles.item} wrap={false}>
                      <View style={styles.row}>
                        <Text style={[dynamicStyles.subheading, styles.bold]}>{edu.institution}</Text>
                        <Text style={[dynamicStyles.body, styles.bold]}>{edu.startDate} – {edu.endDate}</Text>
                      </View>
                      <View style={styles.row}>
                        <Text style={[dynamicStyles.body, styles.italic]}>{edu.degree}</Text>
                        <Text style={[dynamicStyles.body, styles.italic]}>{edu.location}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              );

            case 'certifications':
              return data.certifications.length > 0 && (
                <View key="certifications" style={dynamicStyles.section}>
                  <Text style={[styles.sectionTitle, dynamicStyles.sectionTitle]}>{title}</Text>
                  <View style={styles.bulletList}>
                    {data.certifications.map((cert, index) => (
                      <View key={index} style={[styles.bulletItem, dynamicStyles.bullet]}>
                        {showBullets && <Text style={[styles.bulletPoint, dynamicStyles.body]}>•</Text>}
                        <Text style={[styles.bulletText, dynamicStyles.body]}>{cert}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              );
              
            default:
              return null;
          }
        })}
      </Page>
    </Document>
  );
};
