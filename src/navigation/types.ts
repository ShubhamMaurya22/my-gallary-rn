import { ImageDocument } from "../redux/reducers/imageSlice"

export type BottomTabParamList = {
    'HomeTab': undefined
    'AddTab': undefined
    'SettingTab':undefined
}

export type RootStackParamList = {
    'BottomTabs': undefined
    'AddImageScreen': undefined
    'ViewImageScreen': {data: ImageDocument}
}

export type AuthStackParamList = {
    'LoginScreen' : undefined
    'UpdateDetailsScreen': {
        name: string,
        email: string,
        uri: string
    }
}