import {
    createNavigationContainerRef,
    CommonActions,
    StackActions,
    DrawerActions,
} from '@react-navigation/native'

export const navigationRef = createNavigationContainerRef()

export const navigate = (routeName: string, param?:object) => {
     navigationRef.isReady()
     if(navigationRef.isReady()){
         navigationRef.dispatch(CommonActions.navigate(routeName, param))
     }
}
export const goback = () => {
     navigationRef.isReady()
     if(navigationRef.isReady()){
         navigationRef.dispatch(CommonActions.goBack())
     }
}
export const resetAndNavigation = (routeName: string) => {
     navigationRef.isReady()
     if(navigationRef.isReady()){
         navigationRef.dispatch(CommonActions.reset({
            index:0,
            routes: [{name: routeName}]
        }))
     }
}
export const push = (routeName: string, params?: object) => {
     navigationRef.isReady()
     if(navigationRef.isReady()){
        navigationRef.dispatch(StackActions.push(routeName, params))
    }
}


export function prepareNavigation(){
     navigationRef.isReady()
}

// drawer navigation 
export async function openDrawer() {
    await navigationRef.isReady()
    if(navigationRef.isReady()){
        navigationRef.dispatch(DrawerActions.openDrawer())
    }
    
}

export async function closeDrawer() {
    await navigationRef.isReady()
    if(navigationRef.isReady()){
        navigationRef.dispatch(DrawerActions.closeDrawer())
    }
}


export function toggleDrawer() {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(DrawerActions.toggleDrawer());
    }
}
