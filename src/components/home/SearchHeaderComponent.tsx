import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import MaterialIcons from '@react-native-vector-icons/material-icons'
import { TextInput } from 'react-native-gesture-handler'
import Colors from '../../constant/Colors'
import { fontSizes, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive'

interface SearchHeaderComponentProp {
    currentTheme: string,
    searchText: string
    setSearchText: (str: string) => void
}

const SearchHeaderComponent:FC<SearchHeaderComponentProp> = React.memo(({currentTheme,searchText,setSearchText}) => {
  return (
        <View style={[styles.searchSection, {
            backgroundColor: currentTheme === 'dark' ? Colors.dark.btnColor : Colors.light.btnColor,
            borderColor: currentTheme === 'dark' ? Colors.dark.btnColor : '#999999',
        }]}>
            <MaterialIcons name='search' size={25} color={currentTheme === 'dark' ? Colors.dark.text : Colors.light.text} />
            <TextInput
                placeholder='Search'
                placeholderTextColor={currentTheme === 'dark' ? Colors.dark.greyText : Colors.light.greyText}
                style={[styles.input, {
                    color: currentTheme === 'dark' ? Colors.dark.text : Colors.light.text,
                }]}
                value={searchText}
                onChangeText={setSearchText}
            />
        </View>
  )
})

export default SearchHeaderComponent

const styles = StyleSheet.create({
     searchSection:{
                // backgroundColor: '#fff',
                width: normalizeWidth(90),
                height: normalizeHeight(5),
                borderWidth: 1,
                // borderColor: '#D9D9D9',
                borderRadius: 8,
                marginTop: spacing.vertical.xxs,
                paddingHorizontal: spacing.horizontal.xs,
                flexDirection: 'row',
                alignItems:'center'
               
            },
            input:{
                fontSize: fontSizes.body,
                width: normalizeWidth(77),
            },
})