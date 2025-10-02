import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import {Ionicons} from '@react-native-vector-icons/ionicons'
import {MaterialIcons} from '@react-native-vector-icons/material-icons'
import Colors from '../constant/Colors'

const CustomTabBar:FC<BottomTabBarProps> = ({navigation,state}) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index == index

        const iconName = (() => {
            switch(route.name){
                case 'HomeTab' : 
                    return'collections'
                case 'AddTab': 
                    return  'add'
                case 'SettingTab':
                    return  'settings'
                default:
                    return 'image' 
                }
        })()

        const onPress = () => {
             const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
        }

        const iconSize = route.name == 'AddTab' ? 45 : 24

        return (
            <TouchableOpacity key={route.key} onPress={onPress} style={isFocused == false? styles.tab : [styles.tab, styles.focusTab]}>
                <MaterialIcons name={iconName} size={iconSize}  /> 
                {/* Color add base on theme */}
                {isFocused &&  <View style={styles.activeIndicator}/>}
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
    flexDirection: 'row',
    height: 80,
    // backgroundColor: Colors.dark.background,
    backgroundColor: '#fff',
    justifyContent: 'space-around',
    alignItems: 'center',
    // paddingBottom: 5,
    // marginHorizontal: 20,
    // marginVertical: 20,
    // borderRadius: 50
  },
  tab: {
    alignItems: 'center',
    width: 60,
    height: 45,
    justifyContent: 'center',
    borderRadius: 10,
},
focusTab:{
    backgroundColor: '#F3EFFB',
    width: 60,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  activeIndicator:{
      position: 'absolute',
      bottom: 0,
      width: 40,
      height: 4,
      backgroundColor: '#906CDE',
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      zIndex: -1,
  },
})

export default CustomTabBar
