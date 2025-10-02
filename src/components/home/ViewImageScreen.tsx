import { Image, Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Colors from '../../constant/Colors'
import CustomHeader from '../global/CustomHeader'
import { fontSizes, normalizeFontSize, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive'
import { getImage } from '../../utils/ImagePath'
import { useNavigationMode } from 'react-native-navigation-mode';
// import Icon from 'react-native-vector-icons/'
import {MaterialIcons} from '@react-native-vector-icons/material-icons'
import { goback } from '../../utils/NavigationUtils'
import CustomModal from '../global/CustomModal'
import ImageDetailsModal from './ImageDetailsModal'
import { useAppDispatch, useAppSelector } from '../../redux/reduxHook'
import { RootType } from '../../redux/store'
import {RouteProp, useRoute} from '@react-navigation/native'
import { RootStackParamList } from '../../navigation/types'
import { deleteImage } from '../../redux/api/imageAPI'
import Share from "react-native-share";
import Snackbar from 'react-native-snackbar'
import Spinner from '../global/Spinner'

const STUATUS_BAR_HEIGHT = Platform.OS == 'android' ? StatusBar.currentHeight! + 6 : 0

type ViewImageScreenRouteProp = RouteProp<RootStackParamList, 'ViewImageScreen'>
const ViewImageScreen = () => {
    const route = useRoute<ViewImageScreenRouteProp>()
    const image = route.params.data
    const currentTheme = useAppSelector((state: RootType) => state.theme.currentTheme)
    const [showImageInfo, setShowImageInfo] = useState(false)
    const [showDeleteOption, setShowDeleteOption] = useState(false)
    const [loading, setLoading] = useState(false)
    const dispatch = useAppDispatch()

    const handleDelete = async () => {
        setLoading(true)
        try {
            await dispatch(deleteImage(image.docId))
            Snackbar.show({
                text: 'Image deleted successfully.',
                duration: Snackbar.LENGTH_LONG
            })
            goback()
        } catch (error) {
            console.log(error)
             Snackbar.show({
                text: 'Failed to delete image. Please try again.',
                backgroundColor: 'red',
                duration: Snackbar.LENGTH_LONG
            });
        }finally{
            setLoading(false)
        }
    }

      const shareImage = async () => {
            await Share.open({
            url: image.uri,
            type: "image/jpeg",
            message: "Check out this image!",
            });
        };

    return (
        <SafeAreaView style={[styles.container, {
            backgroundColor: currentTheme == 'dark' ? '#100f0fff' : Colors.light.background ,
        }]}>
                {/* <CustomHeader title='Back' /> */}
                <TouchableOpacity style={styles.backButton} onPress={() => goback()}>
                    <MaterialIcons name='arrow-back' size={34} color={'#fff'} />
                </TouchableOpacity>
                
                <View style={styles.imageContainer}>
                    <Image
                        source={{uri: image.uri}}
                        style={styles.image}
                    />
                    <View style={styles.caption}>
                         <Text style={styles.detailLabel}>Caption :</Text>
                        <Text style={styles.detailValue}>{image.caption}</Text>
                    </View>
                </View>
                {showDeleteOption !== true && showImageInfo !== true && (
                        <View style={styles.imageOptions}>
                            <TouchableOpacity style={styles.options} onPress={shareImage}>
                                <MaterialIcons name='share' size={28} color={'#fff'}/>
                                <Text style={styles.optionText}>Share</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.options} onPress={() => setShowImageInfo(true)}>
                                <MaterialIcons name='info' size={28} color={'#fff'}/>
                                <Text style={styles.optionText}>Info</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.options} onPress={() => setShowDeleteOption(true)}>
                                <MaterialIcons name='delete' size={30} color={'#fff'}/>
                                <Text style={styles.optionText}>Delete</Text>
                            </TouchableOpacity>
                        </View>
                    )
                }

                {showDeleteOption && (
                    <CustomModal 
                        isOpen={showDeleteOption}
                        onClose={() => setShowDeleteOption(false)}
                        firstButtonHandler={handleDelete}
                        firstButtonText='Delete'
                        secondButtonHandler={() => setShowDeleteOption(false)}
                        secondButtonText='Cancel'
                    />
                )}

                {showImageInfo && (
                    <ImageDetailsModal 
                        isOpen={showImageInfo}
                        onClose={() => setShowImageInfo(false)}
                        data={image}
                    />
                )}

                {loading && <Spinner visible={loading} />}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container:{
      width: normalizeWidth(100),
      height: normalizeHeight(100),
      justifyContent: 'center'
    },
    backButton:{
        position: 'absolute',
        // top: STUATUS_BAR_HEIGHT,
        top:0,
        // backgroundColor: '#000000d6',
        backgroundColor: 'rgba(16, 15, 15, 0.5)',
        opacity: 1,
        width: normalizeWidth(100),
        height: normalizeHeight(10),
        justifyContent: 'flex-end',
        paddingBottom: spacing.vertical.xxs,
        paddingHorizontal: spacing.horizontal.xs
    },
    imageContainer:{
        width: normalizeWidth(100),
        height: normalizeHeight(60),
        // backgroundColor: 'green'
    },
    image:{
        width: normalizeWidth(100),
        height: normalizeHeight(50),
        resizeMode: 'contain'
    },
    imageOptions:{
        position: 'absolute',
        bottom: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: normalizeWidth(100),
        height: normalizeHeight(9),
        // backgroundColor: '#fff' , 
        backgroundColor: 'rgba(16, 15, 15, 0.5)',
        paddingHorizontal: spacing.horizontal.s,
        marginBottom: spacing.vertical.xs
    },
    options:{
        justifyContent: 'center',
        alignItems: 'center'
    },
    optionText:{
        fontSize: normalizeFontSize(1.8),
        color: Colors.dark.greyText
    },
    caption:{
            backgroundColor: Colors.dark.btnColor,
            paddingHorizontal: spacing.horizontal.s,
            paddingVertical: spacing.vertical.xs,
            borderRadius: 10,
            marginHorizontal: spacing.horizontal.xs,
            marginVertical: spacing.vertical.xxs,
            gap: spacing.horizontal.s
    },
        detailLabel:{
            fontSize: fontSizes.body,
            fontWeight: '400',
            // color: '#D9D9D9'
            color: Colors.dark.greyText
        },
        detailValue:{
            fontSize: fontSizes.body,
            fontWeight: '400',
            // color: '#D9D9D9'
            color: Colors.dark.text
        },
})

export default ViewImageScreen
