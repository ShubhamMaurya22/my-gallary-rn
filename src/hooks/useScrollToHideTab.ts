import {
  useAnimatedScrollHandler,
  useSharedValue,
  runOnJS
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { Platform } from 'react-native';

const SCROLL_THRESHOLD = 50; // Distance to scroll before hiding/showing

export const useScrollToHideTab = () => {
  const navigation = useNavigation();
  // Shared value to store the previous scroll position
  const lastScrollY = useSharedValue(0); 

  // Function to show/hide the tab bar
  const setTabBarVisibility = (visible: boolean) => {
    // This is the standard React Navigation method to hide/show the tab bar
    navigation.setOptions({
      tabBarStyle: {
        display: visible ? 'flex' : 'none',
        // You might need to add other tab bar styles here
      },
      // You may need to hide the header too, depending on your setup
      headerShown: false,
    });
  };

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      'worklet';
      const currentScrollY = event.contentOffset.y;
      
      // 1. Check if the user is scrolling significantly
      const delta = currentScrollY - lastScrollY.value;

      if (Math.abs(delta) > SCROLL_THRESHOLD) {
        if (delta > 0) {
          // Scrolling DOWN: Hide the tab bar
           runOnJS(setTabBarVisibility)(false);
        } else {
          // Scrolling UP: Show the tab bar
          runOnJS(setTabBarVisibility)(true);
        }
        lastScrollY.value = currentScrollY; // Update previous position
      }
    },
  });

  return scrollHandler;
};