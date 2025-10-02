import {launchImageLibrary, Asset} from 'react-native-image-picker';

interface ImageResponseProp {
  error: string | null;
  success: Asset | null;
}

export const SelectImage = (): Promise<ImageResponseProp> => {
  return new Promise((resolve) => {
    const options = {
      mediaType: 'photo' as const,
      selectionLimit: 1,
    };

    launchImageLibrary(options, (res) => {
      if (res.didCancel) {
        console.log('User cancelled image picker');
        resolve({ error: 'User cancelled image picker', success: null });
      } else if (res.errorCode) {
        console.log('ImagePicker Error: ', res.errorMessage);
        resolve({ error: res.errorMessage || 'Unknown error', success: null });
      } else if (res.assets && res.assets.length > 0) {
        if(res.assets.length < 0){
          resolve({ error: res.errorMessage || 'Please select image again', success: null });
        }
        const selectedImage = res.assets[0];

        const allowedTypes = new Set(['image/jpeg', 'image/png']);
        if(!allowedTypes.has(selectedImage.type || '')){
          resolve({ error: res.errorMessage || 'Please select only JPG/PNG.', success: null });
        }


        console.log('Selected image:', selectedImage.uri);
        resolve({ error: null, success: selectedImage });
      } else {
        resolve({ error: 'No image selected', success: null });
      }
    });
  });
};
