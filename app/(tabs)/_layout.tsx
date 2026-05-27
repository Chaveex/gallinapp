import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Tabs, useRouter, usePathname } from 'expo-router';
import MBottomNav from '../../components/memphis/MBottomNav';

function CustomTabBar() {
  const router = useRouter();
  const pathname = usePathname();

  // Déduire l'onglet actif depuis le pathname
  const activeKey =
    pathname === '/'          ? 'index'     :
    pathname.includes('journal')   ? 'journal'   :
    pathname.includes('reminders') ? 'reminders' :
    pathname.includes('me')        ? 'me'        : 'index';

  return (
    <MBottomNav
      activeKey={activeKey}
      onNavigate={(href) => {
        router.push(href as any);
      }}
    />
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="journal" />
      <Tabs.Screen name="reminders" />
      <Tabs.Screen name="me" />
    </Tabs>
  );
}
