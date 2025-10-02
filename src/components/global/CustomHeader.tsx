import React, { FC } from 'react';
import { Platform, RootTag, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fontSizes, normalizeFontSize, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive';
import { goback } from '../../utils/NavigationUtils';
import {MaterialIcons} from '@react-native-vector-icons/material-icons'
import { useAppSelector } from '../../redux/reduxHook';
import { RootType } from '../../redux/store';
import Colors from '../../constant/Colors';

export const statusBarHeight =
  Platform.OS === 'android'
    ? (StatusBar.currentHeight ?? 0) - spacing.vertical.xxs
    : 0;

interface CustomHeaderProps {
  title?: string;
  description?: string;
  isDashboard?: boolean;
}
//marginTop: Platform.OS == 'android' ? StatusBar.currentHeight! + 6 : 0 
const CustomHeader:FC<CustomHeaderProps> = ({title,description,isDashboard}) => {
  const currentTheme = useAppSelector((state: RootType) => state.theme.currentTheme)

  return (
    <View style={[styles.container, { }]}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap:  normalizeWidth(6), justifyContent: 'center'}}>
            <TouchableOpacity style={styles.icon} onPress={() => goback() }>
                {/* <Icon name={isDashboard ? 'backWhiteIcon' :'headerBackIcon'} /> */}
                <MaterialIcons name='arrow-back' size={32} color={currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}/>
            </TouchableOpacity>
            <View style={{width: normalizeWidth(80)}}>
                <Text style={[styles.title,  {color : currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}]}>{title}</Text>
            </View>
        </View>
        <View style={styles.innerContainer}/>
    </View>
  );
};



const styles = StyleSheet.create({
  container: {
    // paddingHorizontal: spacing.horizontal.s,
    height: normalizeHeight(5),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  icon:{
    // marginBottom: spacing.vertical.xs,
  },
  title: {
    color: '#000000',
    fontWeight: '700',
    fontSize: normalizeFontSize(2.7)
  },
  subtitle: {
    color: '#808080',
    fontWeight: '400',
    fontSize: normalizeFontSize(1.7)
  },
  innerContainer:{
    justifyContent: 'center',
    alignItems: 'center',

  },
});

export default CustomHeader
