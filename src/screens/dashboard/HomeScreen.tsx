import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Icon from '@react-native-vector-icons/ionicons'
import { SafeAreaView } from 'react-native-safe-area-context'
import Colors from '../../constant/Colors'
import { fontSizes, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive'
import { Data } from '../../constant/Data'
import { getImage } from '../../utils/ImagePath'
import Animated from 'react-native-reanimated'
import { useScrollToHideTab } from '../../hooks/useScrollToHideTab'
import ImageCard from '../../components/home/ImageCard'
import { ImageDataList } from '../../components/home/type'
import MaterialIcons from '@react-native-vector-icons/material-icons'
import { navigate } from '../../utils/NavigationUtils'
import { useAppDispatch, useAppSelector } from '../../redux/reduxHook'
import { RootType } from '../../redux/store'
import { fetchImages } from '../../redux/api/imageAPI'
import { ImageDocument } from '../../redux/reducers/imageSlice'
import SearchHeaderComponent from '../../components/home/SearchHeaderComponent'


// const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

const HomeScreen = () => {
    const [searchText, setSearchText] = useState('')
    const scrollHandler = useScrollToHideTab();
    const currentTheme = useAppSelector((state: RootType) => state.theme.currentTheme)
    const dispatch = useAppDispatch()
    const Images = useAppSelector((state: RootType) => state.images.list)

    const renderItem = useCallback(({item}:{item:ImageDocument}) => {
        return <ImageCard item={item} />
    }, [])

    useEffect(() => {
         dispatch(fetchImages())

         return () => {
            console.log('cleanup')
         }
    }, [dispatch])

    const filteredImages = useMemo(() => {
        if (!searchText.trim()) {
            return Images; // If search bar is empty, show all images
        }
        const lowerCaseSearch = searchText.toLowerCase().trim();
        
        // Filter by checking if the image caption includes the search text
        return Images.filter(image => 
            image.caption.toLowerCase().includes(lowerCaseSearch)
        );
    }, [Images, searchText]);

console.log(searchText)

    const headerComponent = useCallback(() => {
        return (
            <View style={[styles.searchSection, {
                backgroundColor: currentTheme == 'dark' ? Colors.dark.btnColor : Colors.light.btnColor,
                borderColor: currentTheme == 'dark' ? Colors.dark.btnColor : '#999999',
            }]}>
                <MaterialIcons name='search' size={25}  color={currentTheme == 'dark' ? Colors.dark.text : Colors.light.text}/>
                <TextInput 
                    placeholder='Search'
                    placeholderTextColor={currentTheme == 'dark' ?  Colors.dark.greyText : Colors.light.greyText}
                    style={[styles.input, {
                         color: currentTheme == 'dark' ?  Colors.dark.text : Colors.light.text,
                    }]}
                    value={searchText}
                    onChangeText={setSearchText}
                />
            </View>
        )
    }, [currentTheme, searchText])

    console.log(searchText)

    const emptyComponent = () => {
        return (
            <View style={styles.emptySection}>
                <Image 
                    source={getImage('emptyImage')}
                    style={styles.emptyImage}
                />
                <Text style={[styles.label, {
                    color: currentTheme == 'dark' ?  Colors.dark.text : Colors.light.text,
                }]}>It looks a little empty in here!</Text>
                {
                    filteredImages.length <= 0 && (
                        <View style={{justifyContent:'center', alignItems:'center'}}>
                            <TouchableOpacity style={styles.button} onPress={() => navigate('AddImageScreen')}>
                                <Text style={[styles.label, {color: Colors.dark.text, fontSize: fontSizes.body}]}>Add Image</Text>
                            </TouchableOpacity>
                        </View>
                    )
                }
            </View>
        )
    }
    console.log('image', Images)

  return (
    <SafeAreaView style={{flex:1, 
        backgroundColor: currentTheme == 'dark' ?  Colors.dark.background : Colors.light.background
    }}>
        <View style={styles.container}>
            <FlatList 
                data={filteredImages}
                keyExtractor={((item, index) => String(index))}
                renderItem={renderItem}
                ListHeaderComponent={
                <SearchHeaderComponent 
                    currentTheme={currentTheme}
                    searchText={searchText}
                    setSearchText={setSearchText}
                />}
                ListEmptyComponent={emptyComponent}
                scrollEventThrottle={16}
                numColumns={2}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={styles.columnWrapper} 
            />
        </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container:{
        marginHorizontal: spacing.horizontal.s
    },
      columnWrapper: {
        justifyContent: 'space-between', 
       
        
        // Add vertical spacing between rows
        // marginBottom: spacing.vertical.s, 
    },
    listContainer:{
        justifyContent:'center',
        // alignItems: 'center',
        gap: spacing.horizontal.s
    },
    searchSection:{
            // backgroundColor: '#fff',
            width: normalizeWidth(90),
            height: normalizeHeight(5),
            borderWidth: 1,
            // borderColor: '#D9D9D9',
            borderRadius: 8,
            marginTop: spacing.vertical.xxs,
            paddingHorizontal: spacing.horizontal.xs,
            flexDirection: 'row',
            alignItems:'center'
           
        },
        input:{
            fontSize: fontSizes.body,
            width: normalizeWidth(77),
        },
        emptySection:{
            justifyContent:'center',
            alignItems: 'center'
        },
        emptyImage:{
        width: normalizeWidth(40),
        height: normalizeHeight(20),
        resizeMode: 'contain',
    },
    label:{
        fontSize: fontSizes.small,
        
        fontWeight: '600'
    },
    button:{
        width: normalizeWidth(40),
        height: normalizeHeight(5),
        borderRadius: 12,
        backgroundColor: Colors.dark.btnColor,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: spacing.vertical.s
    },
})

export default HomeScreen