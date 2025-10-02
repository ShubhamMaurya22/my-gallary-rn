import { Image, PermissionsAndroid, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { fontSizes, normalizeFontSize, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive'
import Colors from '../../constant/Colors'
import CustomHeader from '../../components/global/CustomHeader'
import MaterialIcons from '@react-native-vector-icons/material-icons'
import {Asset} from 'react-native-image-picker'
import {useFormik} from 'formik'
import * as Yup from 'yup'
import { SelectImage } from '../../utils/SelectImage'
import CustomModal from '../../components/global/CustomModal'
import { SelectCameraImage } from '../../utils/SelectCameraImage'
import { useAppDispatch, useAppSelector } from '../../redux/reduxHook'
import { RootType } from '../../redux/store'
import { uploadImages } from '../../redux/api/imageAPI'
import Snackbar from 'react-native-snackbar'
import { goback } from '../../utils/NavigationUtils'
import Spinner from '../../components/global/Spinner'
import Voice from '@react-native-community/voice'


interface AddImageFormData{
    name: string,
    image: Asset | null
}

const validationSchema = Yup.object().shape({
    image: Yup
    .mixed<Asset>()
    .required('Upload valid image (JPEG/PNG).'),

    name:  Yup.string()
    .matches(/^[A-Za-z0-9\s\-.&]+$/, 'Only letters, numbers, spaces, hyphen (-) (.) 0and & are allowed')
    .min(2, 'Caption name is too short')
    .required('Caption'),
})

const AddImageScreen = () => {
    const currentTheme = useAppSelector((state:RootType) => state.theme.currentTheme)

    const [showImageOptions, setShowImageOptions] = useState(false)
    const [loading, setLoading] = useState(false)
    const [fileSize, setFileSize] = useState(null)
    const [error, setError] = useState('')
    const [isListening, setIsListening] = useState(false)


    const dispatch = useAppDispatch()

    const formik = useFormik<AddImageFormData>({
        initialValues: {
            name: '',
            image: null
        },
        validationSchema,
        onSubmit: async(value: any) => {
            setLoading(true)
            try {
                const res = await dispatch(uploadImages(value))
                if(res.success == false){
                    Snackbar.show({
                        text: res.message,
                    })
                    return   
                }

                if(res.success){
                    Snackbar.show({
                        text: 'Image uploaded successfully.',
                        backgroundColor: 'green'
                    })
                    goback()
                }
            } catch (error) {
                console.log(error)
            } finally{
                setLoading(false)
            }
        },
        validateOnMount:true,
        validateOnBlur: true,
    })

    // console.log(formik.values)
    // console.log(formik.errors)

    const handleCamera = useCallback(async() => {
        setLoading(true)
        setShowImageOptions(false)

        try {
            const res = await SelectCameraImage()
            if(res.error){
                setError(res.error)
                return
            }
            if(res.success){
                let {fileName, fileSize, uri} = res.success
                fileSize = +((fileSize || 0) / (1024 * 1024)).toFixed(2)
                console.log(res.success, fileName)
                formik.setFieldValue('image', {
                    fileName: `${fileName?.substring(0,10)}.jpg`,
                    fileSize,
                    uri,
                })
                formik.setFieldTouched('image', true, false)
            }
        } catch (error) {
             console.error("Unexpected camera error:", error);
            setError("An unexpected error occurred while capturing the image.");
        }finally{
            setLoading(false)
        }
    },[formik.values.image])

    const handleGallry = useCallback(async() => {
        setLoading(true)
        setShowImageOptions(false)
        try {
            const res = await SelectImage()
            if(res.error){
                setError(res.error)
                return
            }

            if(res.success){
                console.log(res.success)
                let {fileName, fileSize, uri} = res.success
                fileSize = +((fileSize || 0) / (1024 * 1024)).toFixed(2)
                console.log(fileSize, fileName)
                formik.setFieldValue('image', {
                    fileName,
                    fileSize,
                    uri,
                })
                formik.setFieldTouched('image', true, false)
            }
        } catch (error) {
           console.error("Unexpected camera error:", error);
            setError("An unexpected error occurred while capturing the image.");
        }finally{
            setLoading(false)
        }
    },[formik.values.image])

    const removeImage = useCallback(() => {
        formik.setFieldValue('image', null)
    },[])

    useEffect(() => {
        setTimeout(() => {
            setError('')
        }, 500);
    }, [error])

   useEffect(() => {
        Voice.onSpeechStart = onSpeechStart
        Voice.onSpeechEnd = onSpeechEnd
        Voice.onSpeechResults = onSpeechResult
        Voice.onSpeechError = (error) => console.log('OnSpeech error',error)

        const AndroidPermissionCheck = async () => {
           try {
                await Voice.destroy(); 
             if(Platform.OS === 'android'){
                const hasPermission = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO, 
                    {
                        title: 'Microphone Permission',
                        message: 'Gallary app access to your microphone to recognize speeach',
                        buttonNeutral: 'Ask me later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK'
                    }
                )

                if(hasPermission == PermissionsAndroid.RESULTS.GRANTED){
                    console.log('Voice permission granted')
                }else{
                    console.log('Voice permission denied')
                }
            }

            // const getService = await Voice.getSpeechRecognitionServices()
            // console.log('get service for audio', getService)
           } catch (error) {
            console.log('Android permission error', error)
           }
        }

        AndroidPermissionCheck()

        return () => {
            Voice.destroy().then(Voice.removeAllListeners)
        }
   },[])

   const onSpeechStart =  () => {
    console.log('recording started')
   }

   const onSpeechEnd = () => {
    setIsListening(false)
    console.log('recoding end')
   } 

   const onSpeechResult = (event: any) => {
        console.log('speech result', event)    
        const text = event.value[0]
        formik.setFieldValue('name', text)
        formik.setFieldTouched('name', true, false)
   }

   const startListening = async () => {
    setIsListening(true)
    try {
        await Voice.start('en-US')
    } catch (error:any) {
        setIsListening(false);
        console.log('start listening error', error)
    }
   }

   const stopListening = async () => {
        // try {
        //     await Voice.stop()
        //     setIsListening(false)
        // } catch (error) {
        //     console.log('stop listening error', error)
        // }
   }
  
  return (
        <SafeAreaView style={[styles.container, {
            backgroundColor: currentTheme == 'dark' ? Colors.dark.background: Colors.light.background
        }]}>
            <CustomHeader title='Add Images' />
            <View style={{marginTop: spacing.vertical.xs}} />
            <Text style={[styles.label, {
                color: currentTheme == 'dark' ?  Colors.dark.greyText : Colors.light.greyText
            }]}>Uploda Image</Text>
            <View style={styles.imageContainer}>
                <View style={styles.imageSection}>
                  {  !formik.values.image && (
                    <TouchableOpacity style={styles.selectImageButton} onPress={() => setShowImageOptions(true)}>
                        <MaterialIcons name='add-circle' size={32} color={'grey'}/>
                    </TouchableOpacity>
                  )}

                  {  formik.values.image && (
                    // <TouchableOpacity style={styles.selectImageButton} onPress={() => setShowImageOptions(true)}>
                    //     <MaterialIcons name='add-circle' size={32} color={'grey'}/>
                    // </TouchableOpacity>
                    <View>
                        <Image
                            source={{uri: formik.values.image.uri}}
                            style={styles.selectImageButton}
                        />
                        <TouchableOpacity style={styles.clearIcon} onPress={removeImage}>
                            <MaterialIcons name='clear' size={25} />
                        </TouchableOpacity>
                    </View>
                  )}
                </View>

                {formik.values.image && (
                    <View>
                        <Text style={[styles.detailLabel, {
                            color: currentTheme == 'dark' ? Colors.dark.greyText : Colors.light.greyText
                        }]}>Name :</Text>
                        <Text style={[styles.detailValue, {
                            color: currentTheme == 'dark' ? Colors.dark.text : Colors.light.text
                        }]}>{formik.values.image.fileName}</Text>

                        <Text style={[styles.detailLabel, {
                            color: currentTheme == 'dark' ? Colors.dark.greyText : Colors.light.greyText,
                            marginTop: 5,
                        }]}>Size :</Text>
                        <Text style={[styles.detailValue, {
                            color: currentTheme == 'dark' ? Colors.dark.text : Colors.light.text
                        }]}>{`${formik.values.image.fileSize} MB`}</Text>
                    </View>
                )}
            </View>
           {error && <Text style={styles.error}>{error}</Text>}
           {formik.touched['image'] && formik.errors['image'] && <Text style={styles.error}>{formik.errors['image']}</Text>}
            <View style={styles.fields}>
                <Text style={[styles.label, {
                    color: currentTheme == 'dark' ?  Colors.dark.greyText : Colors.light.greyText
                }]}>Caption</Text>
            <View style={styles.captionSection}>
                    <TextInput 
                        style={styles.input}
                        placeholder='Enter caption'
                        placeholderTextColor={'grey'}
                        value={formik.values.name}
                        onChangeText={(text) => {
                            formik.setFieldValue('name',text)
                            formik.setFieldTouched('name', true, false)
                        }}
                        onBlur={formik.handleBlur('name')}
                    />
                    <TouchableOpacity style={styles.speakIcon} onPress={() => isListening ?  stopListening() : startListening()}>
                        <MaterialIcons name={isListening ? 'more-horiz' :'record-voice-over'} size={32}/>
                    </TouchableOpacity>
            </View>
            {formik.touched['name'] && formik.errors['name'] && <Text style={styles.error}>{formik.errors['name']}</Text>}
            </View>
            <View style={styles.buttonSection}>
                <TouchableOpacity style={styles.submitButton} onPress={() => formik.handleSubmit()}>
                    <Text style={styles.buttonText}>Save</Text>
                </TouchableOpacity>
            </View>
            {showImageOptions && 
            <CustomModal 
                isOpen={showImageOptions}
                onClose={() => setShowImageOptions(false)}
                firstButtonHandler={handleCamera}
                firstButtonText='Open Camera'
                secondButtonHandler={handleGallry}
                secondButtonText='Open Gallary'
            />
            }
            {loading && <Spinner visible={loading} />}
        </SafeAreaView>
  )
}

const styles = StyleSheet.create({
   
    container:{
        flex:1,
        paddingHorizontal: spacing.horizontal.s,
    },
    fields:{
        marginTop: spacing.vertical.xs
    },
    label:{
        fontSize: fontSizes.body,
        fontWeight: '400',
        color: Colors.dark.text
    },
    captionSection:{
        backgroundColor: '#fff',
        // backgroundColor:Colors.dark.btnColor,
        width: normalizeWidth(90),
        height: normalizeHeight(5),
        borderWidth: 1,
        borderColor: '#D9D9D9',
        borderRadius: 8,
        marginTop: spacing.vertical.xxs,
        paddingHorizontal: spacing.horizontal.xs,
        flexDirection: 'row',
        alignItems:'center'
       
    },
    input:{
        color: '#000000CC',
        fontSize: fontSizes.body,
        width: normalizeWidth(77),
    },
    imageContainer:{
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.horizontal.s,
    },
    imageSection:{
        width: normalizeWidth(35),
        // maxHeight: normalizeHeight(25),
        height: 'auto',
        borderWidth: 1,
        borderRadius: 10,
        borderColor: '#D9D9D9',
        backgroundColor: '#fff',
        marginTop: spacing.vertical.xs,
        flexDirection: 'row',
        // flexWrap: 'wrap'
    },
     selectImageButton:{
        width: normalizeWidth(30),
        height: normalizeHeight(12),
        margin: spacing.horizontal.xs,
        backgroundColor: '#E6E6E6',
        borderWidth: 1,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#E6E6E6',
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
        color: Colors.dark.text
    },
    buttonSection:{
        justifyContent: 'center', 
        alignItems: 'center',
        marginTop: spacing.vertical.m,
    },
    submitButton:{
        width: normalizeWidth(44),
        height: normalizeHeight(5.4),
        backgroundColor: Colors.dark.btnColor,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12
    },
    buttonText:{
            color: Colors.dark.text,
            fontSize: fontSizes.body,
            fontWeight: '500',
            textAlign: 'center'
    },
    speakIcon:{
    },
    error:{
        marginTop: spacing.vertical.xxs,
        color: '#eb2525ff',
        fontSize: normalizeFontSize(1.7),
        fontWeight: '400'
    },
    clearIcon:{
        position: 'absolute',
        right: 2,
        top: 2,
        backgroundColor: '#da7676ff',
        borderRadius: 30
    },
})

export default AddImageScreen
