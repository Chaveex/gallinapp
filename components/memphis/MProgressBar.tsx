import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, BORDER } from '../../constants/tokens';

const STEP_COLORS = [COLORS.pink, COLORS.yellow, COLORS.teal, COLORS.purple];

interface MProgressBarProps {
  steps: number;     // total d'étapes (défaut 4)
  current: number;   // étape actuelle 1-based
}

const MProgressBar: React.FC<MProgressBarProps> = ({ steps = 4, current }) => {
  return (
    <View style={styles.row}>
      {Array.from({ length: steps }).map((_, i) => {
        const done = i < current;
        return (
          <View
            key={i}
            style={[
              styles.segment,
              {
                backgroundColor: done ? STEP_COLORS[i % STEP_COLORS.length] : COLORS.white,
                shadowColor: done ? COLORS.ink : 'transparent',
                shadowOffset: { width: 2, height: 2 },
                shadowOpacity: done ? 1 : 0,
                shadowRadius: 0,
                elevation: done ? 2 : 0,
              },
              i < steps - 1 && { marginRight: 4 },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    height: 10,
  },
  segment: {
    flex: 1,
    borderRadius: BORDER.radius.pill,
    borderWidth: BORDER.width,
    borderColor: COLORS.ink,
  },
});

export default MProgressBar;
