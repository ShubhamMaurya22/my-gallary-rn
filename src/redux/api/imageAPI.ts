// upload image
// fetch images for specific person
// search by captions
// delete images

import firestore from '@react-native-firebase/firestore';
import { useSelector } from 'react-redux';
import { AppDispatch, RootType } from '../store';
import uuid from 'react-native-uuid';
import { setImages } from '../reducers/imageSlice';

// const userId = useSelector((state: RootType) => state.user.userId)
const db = firestore();
const imageCollection = db.collection('images');

export const fetchImages =
  () => async (dispatch: AppDispatch, getState: () => RootType)=> {
    const state = getState();
    const userId = state.user.userId;

    try {
      const snapshot = await imageCollection
        .where('userId', '==', userId)
        .orderBy('timestamp', 'desc')
        .get()

      
        const images = snapshot.docs.map((doc:any) => ({
                        docId: doc.id,
                        id: doc.id,   
                        caption: doc.data().caption,
                        userId: doc.data().userId,
                        timestamp: doc.data().timestamp,
                        upload: doc.data().upload,
                        uri: doc.data().uri,
                        name: doc.data().name,
                        size: doc.data().size
                    }
                    ),
                );
            dispatch(setImages(images));
            console.log(`Updated Redux store with ${images.length} images.`);
    } catch (error) {
      console.log(error);
      return () => {}
    }
  };

export const uploadImages =
  (imageData: UploadImageProps) =>
  async (dispatch: AppDispatch, getState: () => RootType) => {
    const state = getState();
    const userId = state.user.userId;
    const id = uuid.v4();
    const date = new Date();
    const localTimeString =
      date.toLocaleDateString() + ' ' + date.toLocaleTimeString();

    try {
      const res = await imageCollection.doc(id).set({
        id: id,
        caption: imageData.name,
        userId: userId,
        timestamp: firestore.FieldValue.serverTimestamp(),
        upload: localTimeString, //"30/9/2025 10:43:01 pm"
        uri: imageData.image.uri,
        name: imageData.image.fileName,
        size: imageData.image.fileSize, // In MB
      });

      await dispatch(fetchImages());
      return {
        success: true,
        message: 'Image uploaded successfully!',
      };
    } catch (error) {
      console.log('image upload.', error);
      return {
        success: false,
        message: 'Failed to upload. try again.',
      };
    }
  };

  // imageApi.ts
// export const listenToImages =
//   () => (dispatch: AppDispatch, getState: () => RootType) => {
//     const state = getState();
//     const userId = state.user.userId;

//     try {
//       const unsubscribe = imageCollection
//         .where("userId", "==", userId)
//         .orderBy("timestamp", "desc")
//         .onSnapshot(
//           (snapshot) => {
//             const images = snapshot.docs.map((doc: any) => ({
//               docId: doc.id,
//               id: doc.id,
//               caption: doc.data().caption,
//               userId: doc.data().userId,
//               timestamp: doc.data().timestamp,
//               upload: doc.data().upload,
//               uri: doc.data().uri,
//               name: doc.data().name,
//               size: doc.data().size,
//             }));
//             dispatch(setImages(images));
//             console.log(`Live update: ${images.length} images fetched`);
//           },
//           (error) => {
//             console.error("Firestore LIVE listener failed:", error);
//           }
//         );

//       // return unsubscribe so UI can clean up
//       return unsubscribe;
//     } catch (error) {
//       console.log("Error listening to images:", error);
//       return () => {};
//     }
//   };

  export const deleteImage =
  (docId: string) => async (dispatch: AppDispatch, getState: () => RootType) => {
    try {
      if (!docId) {
        throw new Error('Document ID is required for deletion.');
      }

      await imageCollection.doc(docId).delete();

      // Since you are using the 'listenToImages' real-time listener, 
      // the Redux store will automatically update after this delete operation completes.
      
      console.log(`Image with docId: ${docId} deleted successfully.`);
       await dispatch(fetchImages()); // Call the one-time fetch function

    

      return {
        success: true,
        message: 'Image deleted successfully!',
      };
    } catch (error) {
      console.error('Image deletion failed:', error);
      return {
        success: false,
        message: 'Failed to delete image. Please try again.',
      };
    }
  };


  export const searchImagesByCaption =
  (searchText: string) =>
  async (dispatch: AppDispatch, getState: () => RootType) => {
    const state = getState();
    const userId = state.user.userId;
    const searchString = searchText.trim();

    if (!userId) {
      console.warn('User ID missing. Cannot perform search.');
      return;
    }

    // If search string is empty, fall back to showing all images
    if (!searchString) {
      // You should dispatch a call to fetch all images here, 
      // or simply rely on your live listener if it's running.
      // For now, we'll just clear the search results.
      dispatch(setImages([])); 
      return;
    }

    try {
      // Range query trick for "starts with" functionality
      const snapshot = await imageCollection
        .where('userId', '==', userId)
        .orderBy('caption') // MUST order by the field you are querying for range
        .startAt(searchString)
        .endAt(searchString + '\uf8ff') // Unicode character used to capture all strings starting with searchString
        .get();

      const images = snapshot.docs.map((doc: any) => ({
        docId: doc.id,
        id: doc.id,
        // ... include all other image fields
        caption: doc.data().caption,
        // ...
      }));

      // NOTE: This will overwrite the live data in your store.
      // You might want a separate state for search results.

    //   dispatch(setImages(images));
      
      return {
        success: true,
        count: images.length,
      };
    } catch (error) {
      console.error('Image search failed:', error);
      // Optional: dispatch an error action
    }
  };