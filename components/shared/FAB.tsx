import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { COLORS, BORDER, SHADOW, TYPOGRAPHY, shadowStyle } from '../../constants/tokens';

interface FABProps {
  onPress: () => void;
  bottom?: number;
  right?: number;
}

const FAB: React.FC<FABProps> = ({ onPress, bottom = 156, right = 16 }) => {
  const offset = SHADOW.md.offset;

  return (
    <View
      style={[
        styles.wrapper,
        { bottom, right, marginBottom: offset, marginRight: offset },
      ]}
    >
      <View style={[shadowStyle(offset, COLORS.ink, 30), { zIndex: 0 }]} />
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={styles.fab}
      >
        <Text style={styles.plus}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    zIndex: 20,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.pink,
    borderWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  plus: {
    ...TYPOGRAPHY.display,
    fontSize: 32,
    color: COLORS.white,
    lineHeight: 36,
    marginTop: -2,
  },
});

export default FAB;
