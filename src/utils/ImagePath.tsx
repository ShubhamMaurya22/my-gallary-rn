const ImagePath = {
    profileImage: () => require('../assets/images/profileImage.png'),
    emptyImage: () => require('../assets/images/emptyImage.png'),
    google: () => require('../assets/images/google.png'),
}


export type Imagekey = keyof typeof ImagePath

export const getImage = (image: Imagekey) => ImagePath[image]()

// // iCons
// import React from 'react';
// import ArrowLeftIcon from '../assets/icons/ArrowLeftIcon.svg'
// import EyeCloseIcon from '../assets/icons/EyeCloseIcon.svg'
// import EyeOpenIcon from '../assets/icons/EyeOpenIcon.svg'
// import keyIcon from '../assets/icons/keyIcon.svg'
// import lockIcon from '../assets/icons/lockIcon.svg'
// import messageIcon from '../assets/icons/messageIcon.svg'
// import background from '../assets/icons/background.svg'
// import downIcon from '../assets/icons/downIcon.svg'
// import successIcon from '../assets/icons/success.svg'
// import errorIcon from '../assets/icons/error.svg'
// import Logo from '../assets/icons/logo.svg'
// import loginIcon from '../assets/icons/loginIcon.svg'
// import homeInactive from '../assets/icons/homeInactive.svg'
// import homeActive from '../assets/icons/homeActive.svg'
// import tagsInactive from '../assets/icons/tagsInactive.svg'
// import tagsActive from '../assets/icons/tagsActive.svg'
// import searchInactive from '../assets/icons/searchInactive.svg'
// import searchActive from '../assets/icons/searchActive.svg'
// import notificationInactive from '../assets/icons/notificationInactive.svg'
// import notificationActive from '../assets/icons/notificationActive.svg'
// import settingInactive from '../assets/icons/settingInactive.svg'
// import settingActive from '../assets/icons/settingActive.svg'
// import userIcon from '../assets/icons/userIcon.svg'
// import heartIcon from '../assets/icons/heartIcon.svg'
// import historyIcon from '../assets/icons/historyIcon.svg'
// import settingIcon from '../assets/icons/settingIcon.svg'
// import infoIcon from '../assets/icons/infoIcon.svg'
// import exportIcon from '../assets/icons/exportIcon.svg'
// import rightIcon from '../assets/icons/rightIcon.svg'
// import notificationIcon from '../assets/icons/notificationIcon.svg'
// import leftArrowBlack from '../assets/icons/leftArrowBlack.svg'
// import editIcon from '../assets/icons/editIcon.svg'

// export const SvgIcons = {
//     lertArrow : ArrowLeftIcon,
//     eyeOpenIcon: EyeOpenIcon,
//     eyeCloseIcon: EyeCloseIcon,
//     keyIcon: keyIcon,
//     lockIcon: lockIcon,
//     messageIcon: messageIcon,
//     logo: Logo,
//     background: background,
//     downIcon: downIcon,
//     successIcon: successIcon,
//     errorIcon: errorIcon,
//     loginIcon: loginIcon,
//     homeInactive:homeInactive,
//     homeActive:homeActive,
//     tagsInactive:tagsInactive,
//     tagsActive:tagsActive,
//     searchInactive:searchInactive,
//     searchActive:searchActive,
//     notificationInactive:notificationInactive,
//     notificationActive:notificationActive,
//     settingInactive:settingInactive,
//     settingActive:settingActive,
//     userIcon:userIcon,
//     heartIcon:heartIcon,
//     settingIcon:settingIcon,
//     infoIcon:infoIcon,
//     exportIcon:exportIcon,
//     historyIcon:historyIcon,
//     rightIcon:rightIcon,
//     notificationIcon:notificationIcon,
//     leftArrowBlack:leftArrowBlack,
//     editIcon:editIcon,

// }

// export type IconName = keyof typeof SvgIcons

// interface IconProps{
//     name: IconName
//     width?: number
//     height?: number
//     fill?: string
// }

// export const Icon:React.FC<IconProps> = ({name, width, height, fill}) => {
//     const SvgIcon = SvgIcons[name];
//     if (!SvgIcon) {
//     console.warn(`Icon "${name}" not found in SvgIcons.`);
//     return null; // or return a default icon
//   }
//     return <SvgIcon width={width} height={height} fill={fill} />;
// }

