import {configureStore} from '@reduxjs/toolkit'
import { persistReducer, persistStore } from 'redux-persist'
import reduxStorage from './storage'
import rootReducers from './rootReducers'

const persistConfig = {
    key: 'root',
    storage: reduxStorage,
    blacklist: [],
    whitelist: ['user', 'theme']
}

const persistedReducer = persistReducer(persistConfig, rootReducers)


export const store = configureStore({
    reducer: persistedReducer,
    middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }),
})

export const persistor = persistStore(store)

export type RootType = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch