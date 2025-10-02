import { Image, StyleSheet,Switch, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { fontSizes, normalizeWidth, spacing } from '../../utils/Responsive'
import Colors from '../../constant/Colors'
import { getImage } from '../../utils/ImagePath'
import MaterialIcons from '@react-native-vector-icons/material-icons'
import { RootType } from '../../redux/store'
import { useAppDispatch, useAppSelector } from '../../redux/reduxHook'
import { toggleTheme } from '../../redux/reducers/themeSlice'
import { removeUser } from '../../redux/reducers/userSlice'
import Snackbar from 'react-native-snackbar'


const SettingScreen = () => {
    const userInfo = useAppSelector((state: RootType) => state.user)
    const currentTheme = useAppSelector((state: RootType) => state.theme.currentTheme)
    const dispatch = useAppDispatch()

    const handleLogout = () => {
        dispatch(removeUser())
        setTimeout(() => {
            Snackbar.show({
                text: 'Logout Successfully',
            })
        }, 100)
    }
    
  return (
    <SafeAreaView style={[styles.container, {
        backgroundColor: currentTheme == 'dark' ? Colors.dark.background : Colors.light.background
    }]}>
        <View style={[styles.userDetailSection, {
                backgroundColor: currentTheme == 'dark' ? Colors.dark.btnColor : Colors.light.btnColor,
        }]}>
            <Image 
                source={{uri: userInfo.userPhoto}}
                style={styles.image}
            />
            <View>
                <Text style={[styles.name, {
                     color: currentTheme == 'light' ? Colors.light.text :Colors.dark.text
                }]}>{userInfo.userName.toUpperCase()}</Text>
                <Text style={[styles.label, {
                    color: currentTheme == 'light' ? Colors.light.text : Colors.dark.text
                }]}>{userInfo.userEmail}</Text>
            </View>
        </View>
        <View style={{marginTop: spacing.vertical.s}}>
            <Text style={[styles.label, {
                    color: currentTheme == 'light' ? Colors.light.text : Colors.dark.text
                }]}>Theme Switch</Text>
            <View style={[styles.settingOptions, {
                backgroundColor:currentTheme == 'dark' ? Colors.dark.btnColor : Colors.light.btnColor,
            }]}>
                <Text style={[styles.label, {
                    color: currentTheme == 'light' ? Colors.light.text : Colors.dark.text
                }]}>Dark Mode</Text>
                <Switch value={currentTheme === 'dark'} onValueChange={() => {
                    const curr = currentTheme == 'light' ? 'dark' : 'light'
                    dispatch(toggleTheme({currentTheme: curr}))
                }}/>
            </View>
        </View>

        {/* <View style={{marginTop: spacing.vertical.s}}>
            <Text style={[styles.label, {
                    color: currentTheme == 'light' ? Colors.light.text : Colors.dark.text
            }]}>Theme Settings</Text>
            <TouchableOpacity style={[styles.settingOptions, {
                backgroundColor:currentTheme == 'dark' ? Colors.dark.btnColor : Colors.light.btnColor,
            }]}>
                <View style={styles.flex}>
                    <MaterialIcons name='light-mode' size={20} color={currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}/>
                    <Text style={[styles.label, {
                        color: currentTheme == 'light' ? Colors.light.text : Colors.dark.text
                    }]}>Light</Text>
                </View>
                <MaterialIcons name='check-box' size={20} color={currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}/>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.settingOptions, {
                backgroundColor:currentTheme == 'dark' ? Colors.dark.btnColor : Colors.light.btnColor,
            }]}>
                <View style={styles.flex}>
                    <MaterialIcons name='dark-mode' size={20} color={currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}/>
                    <Text style={[styles.label, {
                        color: currentTheme == 'light' ? Colors.light.text : Colors.dark.text
                    }]}>Dark</Text>
                </View>
                <MaterialIcons name='check-box-outline-blank' size={20} color={currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}/>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.settingOptions, {
                backgroundColor:currentTheme == 'dark' ? Colors.dark.btnColor : Colors.light.btnColor,
            }]}>
                <View style={styles.flex}>
                    <MaterialIcons name='settings' size={20} color={currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}/>
                    <Text style={[styles.label, {
                        color: currentTheme == 'light' ? Colors.light.text : Colors.dark.text
                    }]}>System</Text>
                </View>
                <MaterialIcons name='check-box' size={20} color={currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}/>
            </TouchableOpacity>
        </View> */}
        <TouchableOpacity style={[styles.logout, {
                backgroundColor:currentTheme == 'dark' ? Colors.dark.btnColor : Colors.light.btnColor,
            }]}
            onPress={handleLogout}
        >
                    <MaterialIcons name='logout' size={20} color={currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}/>
                    <Text style={[styles.label, {
                        color: currentTheme == 'light' ? Colors.light.text : Colors.dark.text,
                    }]}>Logout</Text>
            </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingHorizontal: spacing.horizontal.s,
    },
    userDetailSection:{
        backgroundColor: Colors.dark.btnColor,
        paddingHorizontal: spacing.horizontal.s,
        paddingVertical: spacing.vertical.xs,
        borderRadius: 10,
        marginTop: spacing.vertical.xs,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.horizontal.s
    },
    image:{
        width: normalizeWidth(20),
        height: normalizeWidth(20),
        borderRadius:normalizeWidth(20)
    },
    name:{
        fontSize: fontSizes.small,
        fontWeight: '500',
    },
    label:{
        fontSize: fontSizes.body,
        color:Colors.dark.text,
        fontWeight: '400'
    },
    settingOptions:{
        paddingHorizontal: spacing.horizontal.s,
        paddingVertical: spacing.vertical.xs,
        borderRadius: 12,
        marginTop: spacing.vertical.xxs,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    flex:{
        flexDirection: 'row',
        alignItems:'center',
        gap: spacing.horizontal.xs
    },
    logout:{
        paddingHorizontal: spacing.horizontal.s,
        paddingVertical: spacing.vertical.xs,
        borderRadius: 12,
        marginBottom: spacing.vertical.xs,
        flexDirection: 'row',
        gap: spacing.horizontal.s,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: 0,
        width: normalizeWidth(90),
        marginHorizontal: spacing.horizontal.s
    }
})

export default SettingScreen
