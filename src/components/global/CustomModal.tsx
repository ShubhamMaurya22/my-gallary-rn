import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import Modal from 'react-native-modal'
import { fontSizes, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive'
import Colors from '../../constant/Colors'
import { useAppSelector } from '../../redux/reduxHook'
import { RootType } from '../../redux/store'

interface CustomModalProps{
    isOpen: boolean,
    onClose: () => void
    firstButtonText: string
    firstButtonHandler: () => void
    secondButtonText: string
    secondButtonHandler: () => void
}

const CustomModal:FC<CustomModalProps> = ({firstButtonHandler,firstButtonText,isOpen,onClose,secondButtonHandler,secondButtonText}) => {
    const currentTheme = useAppSelector((state: RootType) => state.theme.currentTheme)
    
  return (
        <Modal
            isVisible={isOpen}
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
            animationIn="slideInUp"
            animationOut="slideOutDown"
            backdropOpacity={0.5}
            style={styles.modal}
        >
            <View style={[styles.container, {
                 backgroundColor: currentTheme == 'dark' ?  '#121111ff' : Colors.light.background,
            }]}>
                    <TouchableOpacity style={styles.button} onPress={firstButtonHandler}>
                        <Text style={[styles.text, {
                            color: currentTheme == 'dark' ?  Colors.dark.text : Colors.light.text,
                        }]}>{firstButtonText}</Text>
                    </TouchableOpacity>
                    <View style={styles.linebreak}/>
                    <TouchableOpacity style={styles.button} onPress={secondButtonHandler}>
                        <Text style={[styles.text, {
                            color: currentTheme == 'dark' ?  Colors.dark.text : Colors.light.text,
                        }]}>{secondButtonText}</Text>
                    </TouchableOpacity>
            </View>
        </Modal>
  )
} 

const styles = StyleSheet.create({
    modal:{
        margin: 0,
        justifyContent: 'flex-end',
    },
    container:{
        maxHeight: normalizeHeight(20),
        width: normalizeWidth(100),
        // backgroundColor: '#121111ff', //121111ff
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        justifyContent:'center',
        alignItems: 'center',
        gap: spacing.vertical.xs,
        paddingBottom: 10
    },
    button:{
width: '100%',
        paddingVertical: spacing.vertical.xs, // Add vertical padding to increase touch area
        alignItems: 'center',
    },
    linebreak:{
        width: normalizeWidth(90),
        height: 0.5,
        backgroundColor: 'grey'
    },
    text:{
        fontSize: fontSizes.small,
    }
})

export default CustomModal
