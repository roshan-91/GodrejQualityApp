import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { useEffect, useRef } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View, Animated } from 'react-native';

import { colors, commonStyles } from '../../utils/theme';
import Screen1 from './Screen1';
import Screen2 from './Screen2';
import Screen3 from './Screen3';
import PrimaryText from '../../components/UI/PrimaryText';
import Menu from '../../screens/Menu/Menu';
import Profile from '../../screens/profile/Profile';
import { RouteName } from '../../constants/RouteName';

const TabArr = [
  { route: RouteName.Menu, label: 'Home', type: '', icon: 'home', component: Menu },
  { route: RouteName.Profile, label: 'Profile', type: '', icon: 'Profile', component: Profile },

];

const Bottom = createBottomTabNavigator();

const TabButton = (props) => {
  const { item, onPress, accessibilityState } = props;
  const focused = accessibilityState.selected;
  const viewScale = useRef(new Animated.Value(focused ? 1 : 0)).current;
  const textOpacity = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(viewScale, {
      toValue: focused ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();

    Animated.timing(textOpacity, {
      toValue: focused ? 1 : 0.4,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [focused]);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={1}
      style={[styles.container ]}>
      <View>
        <Animated.View
          style={[
            StyleSheet.absoluteFillObject,
            { backgroundColor: item.color, borderRadius: 16, transform: [{ scale: viewScale }] }
          ]}
        />
        <View style={[styles.btn, { backgroundColor: focused ? "#7551E9" : colors.lightGray }]}>
          <Animated.View style={{ opacity: textOpacity }}>
            <PrimaryText style={{ color: focused ?colors.white :'#000' , paddingHorizontal: 8 }}>
              {item.label}
            </PrimaryText>
          </Animated.View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function BottomNavigation() {
  return (
    <Bottom.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 60,
          bottom:16,
          position: 'absolute',
          margin: 16,
          borderRadius:8,
          backgroundColor: "#E5E8F3",
          shadowColor: 'black', //Shadow related are only for iOS
          shadowOffset: { width: 0, height: 2 },
          shadowRadius: 2,
          shadowOpacity: 0.26,
          elevation: 2, //Only for Android
          
        },
      }}
    >
      {TabArr.map((item, index) => {
        return (
          <Bottom.Screen
            key={index}
            name={item.route}
            component={item.component}
            options={{
              tabBarShowLabel: false,
              tabBarButton: (props) => <TabButton {...props} item={item} />,
            }}
          />
        );
      })}
    </Bottom.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    
    
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    width:120,
    justifyContent:"center"

  },
});
