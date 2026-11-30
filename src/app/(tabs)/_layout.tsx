import { NativeTabs } from 'expo-router/native-tabs';

// Tab navigator for the two top-level screens. It is nested inside the root Stack
// (src/app/_layout.tsx), so detail screens such as /category/[id] open above the tabs.
export default function TabLayout() {
  return (
    <NativeTabs
      backgroundColor="#FFFFFF"
      indicatorColor="#DCEFE6"
      tintColor="#1F6F50"
      labelStyle={{ selected: { color: '#1F6F50' } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
