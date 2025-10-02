import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { fontSizes, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive'
import Colors from '../../constant/Colors'
import { SafeAreaView } from 'react-native-safe-area-context'
import { getImage } from '../../utils/ImagePath'
import { useAppDispatch } from '../../redux/reduxHook'
import { googleLogin } from '../../redux/SocialLogin'
import Snackbar from 'react-native-snackbar'
import { addUser } from '../../redux/reducers/userSlice'
import { navigate } from '../../utils/NavigationUtils'
import firestore from '@react-native-firebase/firestore';
import Spinner from '../../components/global/Spinner'


const LoginScreen = () => {
  const dispatch = useAppDispatch()
  const userCollection = firestore().collection('users')
  const [loading, setLoading] = useState(false)


  const handleLogin = async () => {
    setLoading(true)
    try {
      const res = await dispatch(googleLogin())
      if(res.succss == false){
        console.log(res.message)
      }else{
        const snapshot = await userCollection.where('userEmail', '==', res.data?.user.email).limit(1).get()

        if(snapshot.empty){
            navigate('UpdateDetailsScreen', {
            email: res.data?.user.email!,
            name: res.data?.user.displayName!,
            uri: res.data?.user.photoURL!
          })
        }else{
           const userData = snapshot.docs[0].data()
           dispatch(addUser({
              userEmail: userData.userEmail,
              userName: userData.userName,
              userPhoto:userData.userPhoto,
              userId : userData.userId,
            }))
        }
      }
    } catch (error) {
      console.log('google', error)
    } finally{
        setLoading(false)
    }
  }
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Welcome! To My Gallary</Text>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Image 
                source={getImage('google')}
                style={styles.image}
            />
            <Text style={styles.buttonText}>Login with Google</Text>
        </TouchableOpacity>

      <Text style={[styles.buttonText, {fontSize: fontSizes.body, marginBottom: spacing.vertical.xs}]}>Developed By Shubham Maurya</Text>
      {loading && <Spinner visible={loading} />}
    </SafeAreaView>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
     container:{
            flex:1,
            paddingHorizontal: spacing.horizontal.s,
            backgroundColor: Colors.dark.background,
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        text:{
            textAlign: 'center',
            color: Colors.dark.text,
            fontSize: fontSizes.title,
            marginTop: spacing.vertical.s,
            fontWeight: '600'
        },
        image:{
            width: normalizeWidth(6),
            height: normalizeWidth(6)
        },
        button:{
                width: normalizeWidth(70),
                height: normalizeHeight(5.4),
                backgroundColor: Colors.dark.btnColor,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 12,
                flexDirection: 'row',
                gap: 10
        },
         buttonText:{
            color: Colors.dark.text,
            fontSize: fontSizes.small,
            fontWeight: '400'
        },
})