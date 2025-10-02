import {useDispatch, useSelector} from 'react-redux'
import {RootType, AppDispatch} from './store'

export const useAppSelector = useSelector.withTypes<RootType>()
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()