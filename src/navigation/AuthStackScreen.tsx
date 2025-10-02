
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'
import { AuthStackParamList } from './types'
import LoginScreen from '../screens/auth/LoginScreen'
import UpdateDetailsScreen from '../screens/auth/UpdateDetailsScreen'

const AuthStackScreen = () => {
  const Stack = createNativeStackNavigator<AuthStackParamList>()
  return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
            initialRouteName='LoginScreen'
        >
            <Stack.Screen name='LoginScreen' component={LoginScreen} />
            <Stack.Screen name='UpdateDetailsScreen' component={UpdateDetailsScreen} />
        </Stack.Navigator>
  )
}

export default AuthStackScreen
