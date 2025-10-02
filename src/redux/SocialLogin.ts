import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { AppDispatch } from "./store";
import axios from "axios";
import { Alert } from "react-native";
import auth ,{ GoogleAuthProvider, signInWithCredential } from '@react-native-firebase/auth';



export const googleLogin = () => async(dispatch: AppDispatch) => {
    try {
        console.log('called')
        await GoogleSignin.signOut()
        await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
        // const signInResult = await GoogleSignin.signIn();
        
        const userInfo  = await GoogleSignin.signIn()
        const {idToken} = await GoogleSignin.getTokens()

        const googleCredential = GoogleAuthProvider.credential(idToken)
        const response = await auth().signInWithCredential(googleCredential);
        console.log("google data", response)
        return {
            succss: true,
            data: response
        }
        
    } catch (error:any) {
        console.log('Google Login Error', error)
        if(error.includes('[auth/network-request-failed]')){
            return {
            succss: false,
            data: null,
            message: 'Network issue, please try again'
            }
        }else{
            return {
                succss: false,
                data: null,
                message: 'Google login failed. try again'
            }
        }
    }
}