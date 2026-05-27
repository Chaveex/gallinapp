import React from 'react';
import { StyleProp, ViewStyle, View } from 'react-native';
import Svg, { Circle, Rect, Polygon, Path } from 'react-native-svg';
import { COLORS } from '../../constants/tokens';

type ShapeType = 'circle' | 'square' | 'triangle' | 'star' | 'zigzag';

interface MShapeProps {
  type: ShapeType;
  size?: number;
  color?: string;
  borderColor?: string;
  style?: StyleProp<ViewStyle>;
}

const MShape: React.FC<MShapeProps> = ({
  type,
  size = 24,
  color = COLORS.yellow,
  borderColor = COLORS.ink,
  style,
}) => {
  const s = size;
  const sw = Math.max(1.5, s * 0.07);

  const renderSvg = () => {
    switch (type) {
      case 'circle':
        return (
          <Svg width={s} height={s} viewBox="0 0 24 24">
            <Circle cx={12} cy={12} r={10} fill={color} stroke={borderColor} strokeWidth={sw} />
          </Svg>
        );
      case 'square':
        return (
          <Svg width={s} height={s} viewBox="0 0 24 24">
            <Rect x={2} y={2} width={20} height={20} rx={3} fill={color} stroke={borderColor} strokeWidth={sw} />
          </Svg>
        );
      case 'triangle':
        return (
          <Svg width={s} height={s} viewBox="0 0 24 24">
            <Polygon points="12,2 22,22 2,22" fill={color} stroke={borderColor} strokeWidth={sw} />
          </Svg>
        );
      case 'star':
        return (
          <Svg width={s} height={s} viewBox="0 0 24 24">
            <Polygon
              points="12,2 14.9,9.5 22.9,9.5 16.5,14.3 18.9,22 12,17.3 5.1,22 7.5,14.3 1.1,9.5 9.1,9.5"
              fill={color}
              stroke={borderColor}
              strokeWidth={sw}
            />
          </Svg>
        );
      case 'zigzag':
        return (
          <Svg width={s} height={s * 0.5} viewBox="0 0 48 12">
            <Path
              d="M0,8 L8,4 L16,8 L24,4 L32,8 L40,4 L48,8"
              fill="none"
              stroke={color}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        );
      default:
        return null;
    }
  };

  return <View style={style}>{renderSvg()}</View>;
};

export default MShape;
