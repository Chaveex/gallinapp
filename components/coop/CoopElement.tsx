import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Rect, Circle, Polygon, Path } from 'react-native-svg';
import { COLORS, BORDER } from '../../constants/tokens';
import { CoopElementType } from '../../types';

interface CoopElementProps {
  type: CoopElementType;
  opacity?: number;
  size?: number;
}

const CoopElement: React.FC<CoopElementProps> = ({ type, opacity = 1, size = 1 }) => {
  switch (type) {
    case 'cabane':
      return (
        <View style={{ opacity }}>
          <Svg width={100 * size} height={90 * size} viewBox="0 0 100 90">
            {/* Corps */}
            <Rect x={0} y={30} width={100} height={60} rx={8} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3} />
            {/* Porte */}
            <Rect x={35} y={55} width={30} height={35} rx={4} fill={COLORS.ink} />
            {/* Fenêtre */}
            <Rect x={10} y={42} width={18} height={18} rx={3} fill={COLORS.tealLt} stroke={COLORS.ink} strokeWidth={2} />
            <Rect x={72} y={42} width={18} height={18} rx={3} fill={COLORS.tealLt} stroke={COLORS.ink} strokeWidth={2} />
            {/* Toit */}
            <Polygon points="50,2 100,32 0,32" fill={COLORS.pink} stroke={COLORS.ink} strokeWidth={3} />
            {/* Shadow md */}
            <Rect x={5} y={35} width={100} height={60} rx={8} fill={COLORS.ink} opacity={0.15} />
          </Svg>
        </View>
      );

    case 'nid':
      return (
        <View style={{ opacity }}>
          <Svg width={58 * size} height={58 * size} viewBox="0 0 58 58">
            {/* Shadow */}
            <Circle cx={34} cy={34} r={26} fill={COLORS.ink} opacity={0.15} />
            {/* Corps */}
            <Circle cx={29} cy={29} r={26} fill={COLORS.pink} stroke={COLORS.ink} strokeWidth={3} />
            {/* Décor */}
            <Path d="M18,22 Q29,12 40,22 Q29,32 18,22 Z" fill={COLORS.pinkLt} opacity={0.6} />
          </Svg>
        </View>
      );

    case 'perchoir':
      return (
        <View style={{ opacity, transform: [{ rotate: '-7deg' }] }}>
          <Svg width={150 * size} height={20 * size} viewBox="0 0 150 20">
            <Rect x={2} y={2} width={150} height={16} rx={8} fill={COLORS.ink} opacity={0.15} />
            <Rect x={0} y={0} width={150} height={16} rx={8} fill={COLORS.purple} stroke={COLORS.ink} strokeWidth={2.5} />
          </Svg>
        </View>
      );

    case 'mangeoire':
      return (
        <View style={{ opacity }}>
          <Svg width={60 * size} height={44 * size} viewBox="0 0 60 44">
            <Rect x={3} y={3} width={60} height={40} rx={6} fill={COLORS.ink} opacity={0.12} />
            <Rect x={0} y={0} width={60} height={40} rx={6} fill={COLORS.teal} stroke={COLORS.ink} strokeWidth={2.5} />
            <Rect x={8} y={8} width={44} height={24} rx={4} fill={COLORS.tealLt} />
          </Svg>
        </View>
      );

    case 'abreuvoir':
      return (
        <View style={{ opacity }}>
          <Svg width={44 * size} height={44 * size} viewBox="0 0 44 44">
            <Circle cx={25} cy={25} r={20} fill={COLORS.ink} opacity={0.12} />
            <Circle cx={22} cy={22} r={20} fill={COLORS.purpleLt} stroke={COLORS.ink} strokeWidth={2.5} />
            <Circle cx={22} cy={22} r={12} fill={COLORS.tealLt} opacity={0.7} />
          </Svg>
        </View>
      );

    default:
      return null;
  }
};

export default CoopElement;
