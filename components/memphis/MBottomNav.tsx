import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Circle, Rect, Polygon } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, BORDER, TYPOGRAPHY } from '../../constants/tokens';

interface NavItem {
  key: string;
  label: string;
  icon: 'circle' | 'square' | 'triangle' | 'star';
  color: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'index',     label: 'Cheptel',  icon: 'circle',   color: COLORS.pink,   href: '/' },
  { key: 'journal',   label: 'Journal',  icon: 'square',   color: COLORS.yellow, href: '/journal' },
  { key: 'reminders', label: 'Rappels',  icon: 'triangle', color: COLORS.teal,   href: '/reminders' },
  { key: 'me',        label: 'Moi',      icon: 'star',     color: COLORS.purple, href: '/me' },
];

interface MBottomNavProps {
  activeKey?: string;
  onNavigate: (href: string) => void;
}

const NavIcon: React.FC<{ icon: NavItem['icon']; active: boolean; color: string }> = ({ icon, active, color }) => {
  const fill = active ? color : 'transparent';
  const stroke = active ? COLORS.ink : COLORS.ink;

  switch (icon) {
    case 'circle':
      return (
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Circle cx={12} cy={12} r={9} fill={fill} stroke={stroke} strokeWidth={2.5} />
        </Svg>
      );
    case 'square':
      return (
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Rect x={3} y={3} width={18} height={18} rx={3} fill={fill} stroke={stroke} strokeWidth={2.5} />
        </Svg>
      );
    case 'triangle':
      return (
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Polygon points="12,3 21,21 3,21" fill={fill} stroke={stroke} strokeWidth={2.5} />
        </Svg>
      );
    case 'star':
      return (
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Polygon
            points="12,2 14.9,9.5 22.9,9.5 16.5,14.3 18.9,22 12,17.3 5.1,22 7.5,14.3 1.1,9.5 9.1,9.5"
            fill={fill}
            stroke={stroke}
            strokeWidth={2.5}
          />
        </Svg>
      );
  }
};

const MBottomNav: React.FC<MBottomNavProps> = ({ activeKey = 'index', onNavigate }) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      {NAV_ITEMS.map((item) => {
        const active = item.key === activeKey;
        return (
          <TouchableOpacity
            key={item.key}
            onPress={() => onNavigate(item.href)}
            style={[
              styles.item,
              active && { backgroundColor: item.color },
            ]}
            activeOpacity={0.8}
          >
            <View style={[styles.iconWrap, !active && { opacity: 0.45 }]}>
              <NavIcon icon={item.icon} active={active} color={item.color} />
            </View>
            <Text
              style={[
                styles.label,
                active ? styles.labelActive : styles.labelInactive,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.paper,
    borderTopWidth: BORDER.widthThick,
    borderColor: COLORS.ink,
    minHeight: 64,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    paddingBottom: 4,
    borderRadius: 0,
  },
  iconWrap: {
    marginBottom: 2,
  },
  label: {
    fontSize: 10,
    textTransform: 'uppercase',
  },
  labelActive: {
    ...TYPOGRAPHY.bodyBold,
    color: COLORS.ink,
  },
  labelInactive: {
    ...TYPOGRAPHY.body,
    color: COLORS.ink,
    opacity: 0.45,
  },
});

export default MBottomNav;
