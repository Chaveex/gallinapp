// GallinApp — Design tokens · Thème Memphis

export const COLORS = {
  pink:     '#ff4fa3',  // accent primaire · CTA · sélection
  pinkLt:   '#ffb4d2',  // fond cards header poule
  yellow:   '#ffd93d',  // accent secondaire · ponte · badges
  yellowLt: '#fff37a',  // fond race sélectionnée · hero avatar
  teal:     '#2ec4c4',  // décor · terrain · background map
  tealLt:   '#7fdede',  // fond du terrain (poulailler)
  purple:   '#a78bfa',  // badges · perchoir
  purpleLt: '#d4c5ff',  // fond cards
  ink:      '#0a0a0a',  // texte · bordures · ombres
  paper:    '#fffaf2',  // fond général cards · écrans formulaires
  white:    '#ffffff',  // fond toggle inactif
  muted:    '#5b5b5b',  // texte secondaire
  grayBg:   '#e7e7e3',  // éléments placés (palette)
} as const;

export const TYPOGRAPHY = {
  display:  { fontFamily: 'Bungee_400Regular', letterSpacing: 0.4 },
  body:     { fontFamily: 'SpaceGrotesk_400Regular' },
  bodyMd:   { fontFamily: 'SpaceGrotesk_500Medium' },
  bodySm:   { fontFamily: 'SpaceGrotesk_600SemiBold' },
  bodyBold: { fontFamily: 'SpaceGrotesk_700Bold' },
  mono:     { fontFamily: 'DMMono_400Regular' },
} as const;

export const BORDER = {
  width:      2.5,
  widthThick: 3,
  color:      '#0a0a0a',
  radius: {
    sm:   8,
    md:   12,
    lg:   14,
    xl:   16,
    pill: 999,
  },
} as const;

export const SHADOW = {
  sm:  { offset: 2,  color: '#0a0a0a' },
  md:  { offset: 5,  color: '#0a0a0a' },
  lg:  { offset: 8,  color: '#0a0a0a' },
  pop: { offset1: 3, color1: '#ff4fa3', offset2: 6, color2: '#0a0a0a' },
} as const;

export const TERRAIN_PATTERN = {
  bg:       '#7fdede',  // tealLt
  dotColor: '#2ec4c4',  // teal
  dotSize:  1.4,
  spacing:  14,
  opacity:  0.4,
} as const;

// Helper : construit le style de shadow hard-edge (View absolue)
export function shadowStyle(
  offset: number,
  color: string,
  borderRadius: number
) {
  return {
    position: 'absolute' as const,
    top:    offset,
    left:   offset,
    right:  -offset,
    bottom: -offset,
    backgroundColor: color,
    borderRadius,
  };
}
