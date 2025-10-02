import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { RootState } from './store'; // If needed for selectors

// 1. Define the type for a single image document
export interface ImageDocument {
  docId: string; // The Firestore document ID
  id: string;    // The uuid.v4() you generated
  caption: string;
  userId: string;
  upload: string,
  timestamp: any; // Use 'any' or firestore.FieldValue type for timestamps
  localTimestamp?: string;
  uri: string; // Local file URI (for this implementation)
  name: string;
  size: number; // In MB
}

// 2. Define the initial state structure
interface ImageState {
  list: ImageDocument[];
  loading: boolean;
  error: string | null;
}

const initialState: ImageState = {
  list: [],
  loading: false,
  error: null,
};

// 3. Create the slice
const imageSlice = createSlice({
  name: 'images',
  initialState,
  reducers: {
        setImages: (state, action: PayloadAction<ImageDocument[]>) => {
        state.list = action.payload;
        state.loading = false; 
        state.error = null;
        },
    }
});

// Export the actions and the reducer
export const { setImages} = imageSlice.actions;

export default imageSlice.reducer;