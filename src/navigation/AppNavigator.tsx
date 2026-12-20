import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import WelcomeScreen from '../screens/WelcomeScreen';
import PhoneNumberScreen from '../screens/PhoneNumberScreen';
import VerificationCodeScreen from '../screens/VerificationCodeScreen';
import ChatListScreen from '../screens/ChatListScreen';
import GlobalSearchScreen from '../screens/GlobalSearchScreen';
import ContactsScreen from '../screens/ContactsScreen';
import NewMessageScreen from '../screens/NewMessageScreen';
import PrivateChatScreen from '../screens/PrivateChatScreen';
import ContactProfileScreen from '../screens/ContactProfileScreen';
import SharedMediaScreen from '../screens/SharedMediaScreen';
import MediaViewerScreen from '../screens/MediaViewerScreen';
import GroupChatScreen from '../screens/GroupChatScreen';
import GroupInformationScreen from '../screens/GroupInformationScreen';
import NewGroupMembersScreen from '../screens/NewGroupMembersScreen';
import NewGroupDetailsScreen from '../screens/NewGroupDetailsScreen';
import ChannelFeedScreen from '../screens/ChannelFeedScreen';
import ChannelInformationScreen from '../screens/ChannelInformationScreen';
import NewChannelScreen from '../screens/NewChannelScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ChatAppearanceScreen from '../screens/ChatAppearanceScreen';
import { useApp } from '../context/AppContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const { theme } = useApp();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: theme.surface, borderTopColor: theme.border },
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.secondaryText,
      }}
    >
      <Tab.Screen name="Chats" component={ChatListScreen} options={{ tabBarIcon: () => <Text>💬</Text> }} />
      <Tab.Screen name="Contacts" component={ContactsScreen} options={{ tabBarIcon: () => <Text>👤</Text> }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ tabBarIcon: () => <Text>⚙️</Text> }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { theme } = useApp();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.surface },
        headerTintColor: theme.text,
        contentStyle: { backgroundColor: theme.background },
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} options={{ title: 'Phone Number' }} />
      <Stack.Screen name="VerificationCode" component={VerificationCodeScreen} options={{ title: 'Verification' }} />
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />

      <Stack.Screen name="Search" component={GlobalSearchScreen} options={{ title: 'Search' }} />
      <Stack.Screen name="NewMessage" component={NewMessageScreen} options={{ title: 'New Message' }} />
      <Stack.Screen name="PrivateChat" component={PrivateChatScreen} options={{ title: 'Chat' }} />
      <Stack.Screen name="ContactProfile" component={ContactProfileScreen} options={{ title: 'Profile' }} />
      <Stack.Screen name="SharedMedia" component={SharedMediaScreen} options={{ title: 'Shared Media' }} />
      <Stack.Screen name="MediaViewer" component={MediaViewerScreen} options={{ headerShown: false, presentation: 'fullScreenModal' }} />

      <Stack.Screen name="GroupChat" component={GroupChatScreen} options={{ title: 'Group Chat' }} />
      <Stack.Screen name="GroupInformation" component={GroupInformationScreen} options={{ title: 'Group Info' }} />
      <Stack.Screen name="NewGroupMembers" component={NewGroupMembersScreen} options={{ title: 'New Group' }} />
      <Stack.Screen name="NewGroupDetails" component={NewGroupDetailsScreen} options={{ title: 'Group Details' }} />

      <Stack.Screen name="ChannelFeed" component={ChannelFeedScreen} options={{ title: 'Channel' }} />
      <Stack.Screen name="ChannelInformation" component={ChannelInformationScreen} options={{ title: 'Channel Info' }} />
      <Stack.Screen name="NewChannel" component={NewChannelScreen} options={{ title: 'New Channel' }} />

      <Stack.Screen name="ChatAppearance" component={ChatAppearanceScreen} options={{ title: 'Appearance' }} />
    </Stack.Navigator>
  );
}
