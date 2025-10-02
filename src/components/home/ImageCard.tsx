import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import { ImageDataList } from './type'
import { getImage } from '../../utils/ImagePath'
import { fontSizes, normalizeFontSize, normalizeHeight, normalizeWidth, spacing } from '../../utils/Responsive'
import Colors from '../../constant/Colors'
import { navigate } from '../../utils/NavigationUtils'
import { ImageDocument } from '../../redux/reducers/imageSlice'


interface ImageCardProp {
    item: ImageDocument
}

const ImageCard:FC<ImageCardProp> = React.memo(({item}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => navigate('ViewImageScreen', {data: item})}>
        <Image 
            source={{uri: item.uri}}
            style={styles.image}
        />
      <Text style={styles.caption}>{item.caption.length > 45 ? `${item.caption.substring(0,45)}...` : item.caption}</Text>
    </TouchableOpacity>
  )
})


const styles = StyleSheet.create({
    container:{
      borderWidth: 1,
      borderColor: '#D6D6D6',
      backgroundColor: '#FDFDFC',
      borderRadius: 24,
      width: normalizeWidth(45),
      height: normalizeHeight(25),
      justifyContent:'center',
      alignItems:'center',
      // marginHorizontal: spacing.horizontal.xxs,
      //   paddingHorizontal: spacing.horizontal.s ,
      shadowColor: "#000",
      shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: 4,
        
    },
    image:{
        width: normalizeWidth(42),
        height: normalizeWidth(42),
        resizeMode: 'cover',
        borderTopRightRadius: 24,
        borderTopLeftRadius: 24,
    },
    caption:{
        fontSize: normalizeFontSize(1.8),
        fontWeight: '600',
        color: Colors.light.text,
        // paddingHorizontal: spacing.horizontal.xs,
        // backgroundColor: 'green',
        marginTop: spacing.vertical.xxs,
        width: normalizeWidth(40)
    }
})

export default ImageCard