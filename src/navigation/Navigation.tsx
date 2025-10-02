import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppStackScreens from './AppStackScreens'
import { NavigationContainer } from '@react-navigation/native'
import { navigationRef } from '../utils/NavigationUtils'
import AuthStackScreen from './AuthStackScreen'
import { useAppSelector } from '../redux/reduxHook'
import { RootType } from '../redux/store'

const Navigation = () => {
  const userLoggedIn = useAppSelector((state: RootType) => state.user.userEmail)
  return (
    <>
        <StatusBar 
            barStyle="light-content"
                // backgroundColor="#fafafa"
            translucent={false} 
        />
        <NavigationContainer ref={navigationRef}>
            {userLoggedIn ? <AppStackScreens /> : <AuthStackScreen />}
        </NavigationContainer>
    </>
  )
}

export default Navigation

const styles = StyleSheet.create({})