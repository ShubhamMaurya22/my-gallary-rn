import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import { BottomTabParamList, RootStackParamList } from './types'
import HomeScreen from '../screens/dashboard/HomeScreen'
import SettingScreen from '../screens/dashboard/SettingScreen'
import CustomTabBar from './CustomTabBar'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import Icon from '@react-native-vector-icons/ionicons'
import { navigate } from '../utils/NavigationUtils'
import AddImageScreen from '../screens/dashboard/AddImageScreen'
import ViewImageScreen from '../components/home/ViewImageScreen'
import { useAppSelector } from '../redux/reduxHook'
import { RootType } from '../redux/store'
import Colors from '../constant/Colors'

const BottomTabs = () => {
    const Tab = createBottomTabNavigator<BottomTabParamList>()

    return (
        <Tab.Navigator
            tabBar={(props) => <CustomTabBar {...props} />}
            screenOptions={{
                headerShown: false,
                animation: 'shift',
            }}

        >
            <Tab.Screen name='HomeTab' component={HomeScreen}
            />
            <Tab.Screen 
                name='AddTab' 
                component={HomeScreen} 
                listeners={{
                    tabPress: (e) => {
                        e.preventDefault()
                        navigate('AddImageScreen')
                    }
                }}
            />
            <Tab.Screen name='SettingTab' component={SettingScreen} />
        </Tab.Navigator>
    )
}


const AppStackScreens = () => {
    const Stack = createNativeStackNavigator<RootStackParamList>()
    const currentTheme = useAppSelector((state: RootType) => state.theme.currentTheme)
    

    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name='BottomTabs' component={BottomTabs} 
                options={{
                    headerStyle: {
                        backgroundColor: currentTheme == 'dark' ? Colors.dark.background : Colors.light.background
                    }
                }}
            />
            <Stack.Screen name='AddImageScreen' component={AddImageScreen} 
                 options={{
                    headerStyle: {
                        backgroundColor: currentTheme == 'dark' ? Colors.dark.background : Colors.light.background
                    }
                }}
            />
            <Stack.Screen name='ViewImageScreen' component={ViewImageScreen} 
                 options={{
                    headerStyle: {
                        backgroundColor: currentTheme == 'dark' ? Colors.dark.background : Colors.light.background
                    }
                }}
            />
            
        </Stack.Navigator>
    )
}

const styles = StyleSheet.create({})

export default AppStackScreens
