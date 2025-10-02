import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { fontSizes, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive'
import Colors from '../../constant/Colors'
import MaterialIcons from '@react-native-vector-icons/material-icons'
import {useFormik} from 'formik'
import * as Yup from 'yup'
import { SelectImage } from '../../utils/SelectImage'
import { AuthStackParamList } from '../../navigation/types'
import {RouteProp, useRoute} from '@react-navigation/native'
import { useAppDispatch } from '../../redux/reduxHook'
import { addUser } from '../../redux/reducers/userSlice'
import firestore from '@react-native-firebase/firestore';
import uuid from 'react-native-uuid';
import Snackbar from 'react-native-snackbar'


type UpdateScreenRouteProps = RouteProp<AuthStackParamList, 'UpdateDetailsScreen'>

const validationSchema = Yup.object().shape({
    image: Yup
    .string()
    .required('Upload valid image (JPEG/PNG).'),

    name:  Yup.string()
    .matches(/^[A-Za-z0-9\s\-&]+$/, 'Only letters, numbers, spaces, hyphen (-) and & are allowed')
    .min(2, 'Name is too short')
    .required('User name is required'),
})


const UpdateDetailsScreen = () => {
    const route = useRoute<UpdateScreenRouteProps>()
    const dispatch = useAppDispatch()
    const userCollection = firestore().collection('users')
    const [error, setError] = useState('')
    const {email,name,uri} = route.params
    console.log(email, name, uri)

    const formik = useFormik({
        initialValues : {
            image: uri || '',
            name: name || '',
        },
        validationSchema,
        onSubmit: async(values) => {
            try {
                    const id = uuid.v4()
                    // new user 
                    await userCollection.doc(id).set({
                            userEmail: email,
                            userName: values.name,
                            userPhoto: values.image,
                            userId : id,
                    })

                        dispatch(addUser({
                                userEmail: email,
                                userName: values.name,
                                userPhoto: values.image,
                                userId : id,
                        }))
                        console.log('user logged in succssesfully')
            } catch (error) {
                console.log(error)
                Snackbar.show({
                    text: 'Failed to login. try again.'
                })
            }
        },
        validateOnMount:true,
        validateOnBlur: true,
    })

    const openGallary = async () => {
        const res = await SelectImage()
        if(res.error){
            setError(res.error)
            return 
        }
        console.log(res.success)
        formik.setFieldValue('image', res.success?.uri)
        formik.setFieldTouched('image', true, false)
    }

    const removeImage = () => {
            formik.setFieldValue('image', null)
    }

    console.log(formik.errors)

  return (
    <SafeAreaView style={styles.container}>
      <View style={{marginTop: spacing.vertical.xs}} />
                  <Text style={[styles.label, {color:Colors.dark.greyText }]}>
                    Select Profile Image
                  </Text>
                  <View style={styles.imageContainer}>
                      <View style={styles.imageSection}>
                        {  !formik.values.image && (
                          <TouchableOpacity style={styles.selectImageButton} onPress={openGallary}>
                              <MaterialIcons name='add-circle' size={32} color={'grey'}/>
                          </TouchableOpacity>
                        )}
      
                        {  formik.values.image && (
                          <View>
                              <Image
                                  source={{uri: formik.values.image}}
                                  style={styles.selectImageButton}
                              />
                              { formik.values.image === uri && (
                                <TouchableOpacity style={styles.clearIcon} onPress={removeImage}>
                                    <MaterialIcons name='clear' size={25} />
                                </TouchableOpacity>
                              )}
                          </View>
                        )}
                      </View>
                  </View>
                  <View style={styles.fields}>
                      <Text style={[styles.label, {
                          color:Colors.dark.greyText
                      }]}>Username</Text>
                  <View style={styles.captionSection}>
                          <TextInput 
                              style={styles.input}
                              placeholder='Enter Name'
                              placeholderTextColor={'grey'}
                              value={formik.values.name}
                              onChangeText={(text) => {
                                  formik.setFieldValue('name',text)
                                  formik.setFieldTouched('name', true, false)
                              }}
                              onBlur={formik.handleBlur('name')}
                          />
                  </View>
                  {formik.touched['name'] && formik.errors['name'] && <Text style={styles.error}>{formik.errors['name']}</Text>}
                  </View>
                  <View style={styles.buttonSection}>
                      <TouchableOpacity style={styles.submitButton} onPress={() => formik.handleSubmit()}>
                          <Text style={styles.buttonText}>Save</Text>
                      </TouchableOpacity>
                  </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingHorizontal: spacing.horizontal.s,
        backgroundColor: Colors.dark.background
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
            fontSize: fontSizes.body,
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

export default UpdateDetailsScreen
