import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, Dimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { TERRAIN_PATTERN } from '../../constants/tokens';

interface MTerrainDotsProps {
  style?: StyleProp<ViewStyle>;
  width?: number;
  height?: number;
}

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

const MTerrainDots: React.FC<MTerrainDotsProps> = ({ style, width = SCREEN_W, height = SCREEN_H }) => {
  const { bg, dotColor, dotSize, spacing, opacity } = TERRAIN_PATTERN;

  // Générer les points sur toute la surface
  const circles: { cx: number; cy: number }[] = [];
  for (let y = 0; y <= height + spacing; y += spacing) {
    for (let x = 0; x <= width + spacing; x += spacing) {
      circles.push({ cx: x, cy: y });
    }
  }

  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: bg }, style]}>
      <Svg
        width={width}
        height={height}
        style={{ opacity }}
      >
        {circles.map((c, i) => (
          <Circle
            key={i}
            cx={c.cx}
            cy={c.cy}
            r={dotSize}
            fill={dotColor}
          />
        ))}
      </Svg>
    </View>
  );
};

export default MTerrainDots;
