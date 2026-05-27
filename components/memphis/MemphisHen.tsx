import React from 'react';
import Svg, {
  Circle, Ellipse, Path, Rect, Polygon, G, Defs, Pattern as SvgPattern,
  Line,
} from 'react-native-svg';
import { COLORS } from '../../constants/tokens';
import { CrestType, PatternType } from '../../types';

interface MemphisHenProps {
  size?: number;
  body?: string;
  crest?: CrestType;
  beak?: string;
  pattern?: PatternType;
  accent?: string;
  pose?: 'side' | 'top';
}

const MemphisHen: React.FC<MemphisHenProps> = ({
  size = 64,
  body = COLORS.white,
  crest = 'simple',
  beak = COLORS.yellow,
  pattern = null,
  accent = COLORS.pink,
  pose = 'side',
}) => {
  const s = size;
  const ink = COLORS.ink;

  if (pose === 'top') {
    // Vue de dessus — ellipse corps + petites ailes + tête
    return (
      <Svg width={s} height={s} viewBox="0 0 64 64">
        {/* Corps */}
        <Ellipse cx={32} cy={36} rx={18} ry={22} fill={body} stroke={ink} strokeWidth={2.5} />
        {/* Ailes */}
        <Ellipse cx={14} cy={36} rx={8} ry={13} fill={body} stroke={ink} strokeWidth={2} />
        <Ellipse cx={50} cy={36} rx={8} ry={13} fill={body} stroke={ink} strokeWidth={2} />
        {/* Pattern dots sur le corps */}
        {pattern === 'dots' && (
          <G>
            <Circle cx={28} cy={32} r={2.5} fill={accent} opacity={0.7} />
            <Circle cx={36} cy={36} r={2.5} fill={accent} opacity={0.7} />
            <Circle cx={28} cy={42} r={2.5} fill={accent} opacity={0.7} />
            <Circle cx={36} cy={46} r={2} fill={accent} opacity={0.7} />
          </G>
        )}
        {pattern === 'stripes' && (
          <G>
            <Line x1={20} y1={28} x2={44} y2={28} stroke={accent} strokeWidth={2} opacity={0.6} />
            <Line x1={18} y1={35} x2={46} y2={35} stroke={accent} strokeWidth={2} opacity={0.6} />
            <Line x1={20} y1={42} x2={44} y2={42} stroke={accent} strokeWidth={2} opacity={0.6} />
          </G>
        )}
        {/* Tête */}
        <Circle cx={32} cy={16} r={11} fill={body} stroke={ink} strokeWidth={2.5} />
        {/* Yeux */}
        <Circle cx={27} cy={14} r={2} fill={ink} />
        <Circle cx={37} cy={14} r={2} fill={ink} />
        <Circle cx={27.7} cy={13.3} r={0.7} fill={COLORS.white} />
        <Circle cx={37.7} cy={13.3} r={0.7} fill={COLORS.white} />
        {/* Bec */}
        <Polygon points="30,18 34,18 32,22" fill={beak} stroke={ink} strokeWidth={1.5} />
        {/* Crête (vue dessus = visible en haut) */}
        <CrestTopView crest={crest} accent={accent} ink={ink} />
      </Svg>
    );
  }

  // Vue de côté (défaut)
  return (
    <Svg width={s} height={s} viewBox="0 0 64 64">
      {/* Corps */}
      <Ellipse cx={30} cy={40} rx={22} ry={17} fill={body} stroke={ink} strokeWidth={2.5} />
      {/* Pattern */}
      {pattern === 'dots' && (
        <G>
          <Circle cx={24} cy={38} r={3} fill={accent} opacity={0.7} />
          <Circle cx={34} cy={34} r={3} fill={accent} opacity={0.7} />
          <Circle cx={38} cy={44} r={2.5} fill={accent} opacity={0.7} />
        </G>
      )}
      {pattern === 'stripes' && (
        <G>
          <Line x1={12} y1={36} x2={48} y2={36} stroke={accent} strokeWidth={2.5} opacity={0.55} />
          <Line x1={12} y1={44} x2={50} y2={44} stroke={accent} strokeWidth={2.5} opacity={0.55} />
        </G>
      )}
      {/* Queue */}
      <Path d="M50 36 Q60 20 56 30" stroke={ink} strokeWidth={2} fill={body} />
      {/* Aile */}
      <Ellipse cx={30} cy={40} rx={14} ry={10} fill="none" stroke={ink} strokeWidth={1.5} />
      {/* Tête */}
      <Circle cx={14} cy={26} r={12} fill={body} stroke={ink} strokeWidth={2.5} />
      {/* Œil */}
      <Circle cx={10} cy={24} r={2.5} fill={ink} />
      <Circle cx={10.8} cy={23.2} r={0.8} fill={COLORS.white} />
      {/* Barbillon */}
      <Ellipse cx={10} cy={33} rx={4} ry={5} fill={accent} stroke={ink} strokeWidth={1.5} />
      {/* Bec */}
      <Path d="M4 26 L-2 27 L4 30 Z" fill={beak} stroke={ink} strokeWidth={1.5} />
      {/* Pattes */}
      <Path d="M22 55 L20 62 M20 62 L17 65 M20 62 L23 65" stroke={ink} strokeWidth={2} strokeLinecap="round" fill="none" />
      <Path d="M34 55 L32 62 M32 62 L29 65 M32 62 L35 65" stroke={ink} strokeWidth={2} strokeLinecap="round" fill="none" />
      {/* Crête */}
      <CrestSideView crest={crest} accent={accent} ink={ink} />
    </Svg>
  );
};

// --- Crêtes vue côté ---
const CrestSideView: React.FC<{crest: CrestType; accent: string; ink: string}> = ({ crest, accent, ink }) => {
  switch (crest) {
    case 'mohawk':
      return (
        <G>
          <Path d="M8 14 L10 6 L13 14" fill={accent} stroke={ink} strokeWidth={1.5} />
          <Path d="M12 15 L14 7 L17 15" fill={accent} stroke={ink} strokeWidth={1.5} />
          <Path d="M16 16 L18 9 L21 16" fill={accent} stroke={ink} strokeWidth={1.5} />
        </G>
      );
    case 'pompon':
      return (
        <Circle cx={14} cy={12} r={8} fill={accent} stroke={ink} strokeWidth={2} />
      );
    case 'tuft':
      return (
        <G>
          <Path d="M10 14 L8 4 L14 12" fill={accent} stroke={ink} strokeWidth={1.5} />
          <Path d="M16 14 L20 5 L18 13" fill={accent} stroke={ink} strokeWidth={1.5} />
        </G>
      );
    default: // simple
      return (
        <G>
          <Path d="M9 16 L10 8 L13 16" fill={accent} stroke={ink} strokeWidth={1.5} />
          <Path d="M13 15 L15 8 L18 15" fill={accent} stroke={ink} strokeWidth={1.5} />
        </G>
      );
  }
};

// --- Crêtes vue dessus ---
const CrestTopView: React.FC<{crest: CrestType; accent: string; ink: string}> = ({ crest, accent, ink }) => {
  switch (crest) {
    case 'mohawk':
      return (
        <G>
          <Path d="M28 6 L32 2 L36 6" fill={accent} stroke={ink} strokeWidth={1.5} />
          <Path d="M30 4 L32 0 L34 4" fill={accent} stroke={ink} strokeWidth={1} />
        </G>
      );
    case 'pompon':
      return <Circle cx={32} cy={6} r={6} fill={accent} stroke={ink} strokeWidth={2} />;
    case 'tuft':
      return (
        <G>
          <Path d="M28 8 L26 2 L32 6" fill={accent} stroke={ink} strokeWidth={1.5} />
          <Path d="M34 8 L38 2 L32 6" fill={accent} stroke={ink} strokeWidth={1.5} />
        </G>
      );
    default:
      return (
        <G>
          <Path d="M29 8 L30 2 L33 8" fill={accent} stroke={ink} strokeWidth={1.5} />
          <Path d="M33 8 L34 2 L37 8" fill={accent} stroke={ink} strokeWidth={1.5} />
        </G>
      );
  }
};

export default MemphisHen;
