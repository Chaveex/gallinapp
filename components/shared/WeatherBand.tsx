import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, BORDER, SHADOW, TYPOGRAPHY, shadowStyle } from '../../constants/tokens';

interface WeatherBandProps {
  temp?: number;
  condition?: string;
}

const WeatherBand: React.FC<WeatherBandProps> = ({
  temp = 18,
  condition = 'Ensoleillé',
}) => {
  const icon = condition.toLowerCase().includes('pluie') ? '🌧️' :
               condition.toLowerCase().includes('nuage') ? '⛅' : '☀️';
  const offset = SHADOW.sm.offset;

  return (
    <View style={{ marginBottom: offset, marginRight: offset }}>
      <View style={[shadowStyle(offset, COLORS.ink, BORDER.radius.pill), { zIndex: 0 }]} />
      <View style={styles.pill}>
        <Text style={styles.text}>{icon} {temp}°C · {condition}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pill: {
    backgroundColor: COLORS.yellow,
    borderRadius: BORDER.radius.pill,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
    paddingHorizontal: 16,
    paddingVertical: 8,
    zIndex: 1,
  },
  text: {
    ...TYPOGRAPHY.bodyBold,
    fontSize: 12,
    color: COLORS.ink,
  },
});

export default WeatherBand;
