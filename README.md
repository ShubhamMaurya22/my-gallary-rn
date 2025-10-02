# 📸 My Gallery: A Secure & Feature-Rich Image Gallery Application

**My Gallery** is a modern, cross-platform mobile application designed to securely store and showcase user-uploaded images. Built using **React Native CLI** and backed by **Google Firebase**, it provides a seamless user experience from secure authentication to advanced image management.

## ✨ Project Highlights & Bonus Tasks Completed

This project successfully integrates several complex features, demonstrating proficiency in React Native, Redux, and Firebase.

| Feature | Status | Implementation Details |
| :--- | :--- | :--- |
| **Firebase Integration** | ✅ Completed | Utilized **Firestore** for data persistence (user profiles, image metadata) and **Firebase Storage** for secure image hosting. |
| **Dark Mode** | ✅ Completed | Fully implemented across **all screens**, allowing users to toggle between Light and Dark themes for better accessibility and experience. |
| **Local Search/Filter** | ✅ Completed | Implemented fast, client-side searching based on **image captions**, filtering the local Redux state for optimal performance. |
| **React Native CLI** | ✅ Completed | Built using the CLI environment for full control and confidence in delivering native features, contrasting with initial plans for Expo. |
| **APK Generation** | ✅ Completed | Release APK successfully generated for Android distribution. |
| **Voice Caption** | ❌ Not Working | Voice-to-Text functionality for captions was attempted but could not be finalized within the scope, remaining a known area for future enhancement. |

## 🚀 Application Flow & Architecture

The application follows a secure and logical flow designed for both new and returning users.

### 1. Initial Access & Authentication

| Screen | User Status | Description |
| :--- | :--- | :--- |
| **Login Screen** | New/Existing | User initiates login via **Google Sign-In (Email Selection)**, providing a secure, familiar authentication method. |
| **Confirm Details Screen** | **New User** | If the selected email is not found in Firestore, the user is navigated here. They set their **unique username** and can upload or select a **profile image** (defaulting to their Google profile picture). |
| **Home Screen** | **Existing User** | If the user profile exists in Firestore, they bypass the details screen and are **navigated directly to the Home Screen** for quick access. |

### 2. Core Functionality

Once logged in, the user is presented with the Home Screen, which displays a **two-column grid** of their uploaded images.

* **Home Screen (Image Management)**:
    * Displays all user images fetched from Firestore.
    * Images are rendered in an efficient two-column grid using `FlatList`.
    * Features a **Search Bar** to quickly filter images by caption.
* **Add Image Screen**:
    * Users can select or capture new images using the device's **Camera or Gallery**.
    * They can provide a text-based **caption** for the image. *(Note: Voice-based captioning is planned but currently non-functional.)*
    * The image is uploaded to **Firebase Storage**, and its metadata (URI, caption, userId) is stored in **Firestore**.
* **View Image Screen**:
    * Tapping an image navigates the user to a full-screen view.
    * **Options Bar** at the bottom allows:
        * **Share**: Native sharing functionality to share the image URI.
        * **Info**: Opens a modal showing detailed metadata (date, time, etc.).
        * **Delete**: Triggers a confirmation modal and handles image deletion from **both Firestore and Firebase Storage**.

### 3. Logout

* A dedicated **Logout button** is provided to securely sign the user out of the application and Firebase Auth session.

## ⚙️ Technical Stack

* **Framework**: React Native CLI
* **State Management**: Redux Toolkit (RTK)
* **Database**: Google Firebase (Firestore & Storage)
* **Authentication**: Firebase Authentication (Google Sign-In)
* **Styling**: `StyleSheet` with custom responsive utility functions.
* **Key Libraries**: `@react-native-firebase/*`, `react-native-share`, `react-native-snackbar`.

## 🧑‍💻 Note on Development & Time Management

It is important to note that this project was completed in my free time, outside of the demanding 7-8 hour daily commitment to my current internship role. This time constraint influenced the development choices, specifically the decision to switch from Expo to the **React Native CLI**. I chose the CLI environment because I am more confident in my ability to implement complex native features and deliver a reliable, finished product, including the challenging bonus tasks, within the available development window. This decision allowed for the successful implementation of the core features and the mentioned bonuses.

## 📦 Installation & Setup

1.  **Clone the Repository:**
    ```bash
    git clone [Your Repository URL]
    cd My_Gallary
    ```
2.  **Install Dependencies:**
    ```bash
    npm install 
    # or
    yarn install
    ```
3.  **Firebase Setup:**
    * Create a Firebase project and enable **Authentication (Google)** and **Firestore**.
    * Download the `google-services.json` file and place it in the `android/app` directory.
4.  **Run the Application:**
    ```bash
    # Start Metro Bundler
    npm start
    
    # Run on Android (from project root)
    npx react-native run-android
    ```