import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import Modal from 'react-native-modal'
import { fontSizes, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive'
import Colors from '../../constant/Colors'
import { useAppSelector } from '../../redux/reduxHook'
import { RootType } from '../../redux/store'
import { ImageDocument } from '../../redux/reducers/imageSlice'


interface ImageDetailsModalProps{
    isOpen: boolean,
    onClose: () => void
    data: ImageDocument
}

const ImageDetailsModal:FC<ImageDetailsModalProps> = ({data,isOpen,onClose}) => {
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
            <Text style={[styles.title, {
                 color: currentTheme == 'dark' ?  Colors.dark.text : Colors.light.text,
            }]}>Details</Text>
            <View>
                <Text style={[styles.detailLabel, {
                    color: currentTheme == 'dark' ?  Colors.dark.greyText : Colors.light.greyText
                }]}>Name :</Text>
                <Text style={[styles.detailValue, {
                    color: currentTheme == 'dark' ?  Colors.dark.text : Colors.light.text,
                }]}>{data.name}</Text>

                <Text style={[styles.detailLabel, {marginTop: spacing.vertical.s, 
                    color: currentTheme == 'dark' ?  Colors.dark.greyText : Colors.light.greyText
                }]}>Time :</Text>
                <Text style={[styles.detailValue, {
                    color: currentTheme == 'dark' ?  Colors.dark.text : Colors.light.text,
                }]}>{data.upload}</Text>

                <Text style={[styles.detailLabel, {marginTop: spacing.vertical.s, 
                    color: currentTheme == 'dark' ?  Colors.dark.greyText : Colors.light.greyText
                }]}>Size :</Text>
                <Text style={[styles.detailValue, {
                    color: currentTheme == 'dark' ?  Colors.dark.text : Colors.light.text,
                }]}>{`${data.size} MB`}</Text>
            </View>
        </View>
   </Modal>
  )
}

const styles = StyleSheet.create({
    modal:{
        margin:0,
        justifyContent: 'flex-end'
    },
    container:{
        flex:1,
        maxHeight: normalizeHeight(35),
        width: normalizeWidth(100),
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        // justifyContent:'center',
        // alignItems: 'center',
        gap: spacing.vertical.xs,
        paddingHorizontal: spacing.horizontal.s,
        paddingVertical: spacing.vertical.s,
    },
    title:{
        fontSize: fontSizes.title,
        fontWeight: '700',
        textAlign: 'left'
    }, 
    detailLabel:{
            fontSize: fontSizes.body,
            fontWeight: '400',
            // color: '#D9D9D9'
    },
    detailValue:{
            fontSize: fontSizes.body,
            fontWeight: '400',
            // color: '#D9D9D9'
            marginTop: spacing.vertical.xxs
        },
})

export default ImageDetailsModal
