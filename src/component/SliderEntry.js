// import React, { Component } from 'react';
// import { View, Text, Image, TouchableOpacity, Platform } from 'react-native';
// import PropTypes from 'prop-types';
// import { ParallaxImage } from 'react-native-snap-carousel';
// import styles from '../utils/style';
// const IS_IOS = Platform.OS === 'ios';

// export default class SliderEntry extends Component {

//     static propTypes = {
//         data: PropTypes.object.isRequired,
//         action: PropTypes.func,
//         even: PropTypes.bool,
//         parallax: PropTypes.bool,
//         parallaxProps: PropTypes.object,
//         touchaostyle: PropTypes.object,
//         imageStyle: PropTypes.object,
//         textContainer: PropTypes.object,
//     };

//     get image() {
//         const { data: { image }, parallax, parallaxProps, even, imageStyle } = this.props;
//         return parallax ? (
//             <ParallaxImage
//                 source={{ uri: image }}
//                 containerStyle={[styles.imageContainer, even ? styles.imageContainerEven : {}]}
//                 style={styles.image}
//                 // parallaxFactor={0.35}
//                 parallaxFactor={0.01}
//                 showSpinner={true}
//                 spinnerColor={'rgba(0, 0, 0, 0.4)'}
//                 {...parallaxProps}
//             />
//         ) : (
//             <Image
//                 source={{ uri: image }}
//                 style={styles.image}
//             />
//         );
//     }

//     render() {
//         const { action ,data: { id ,title, subtitle }, even, touchaostyle,textContainer } = this.props;

//         const uppercaseTitle = title ? (
//             <View style={IS_IOS?([textContainer, even ? styles.textContainerEven : {}]):[styles.textContainer, even ? styles.textContainerEven : {}]}>
//                 <Text
//                     style={[styles.title,{height:'auto'}, even ? styles.titleEven : {}]}
//                     numberOfLines={2}
//                 >
//                     {title.toUpperCase()}
//                 </Text>
//                 <Text
//                     style={[styles.subtitle, even ? styles.subtitleEven : {}]}
//                     numberOfLines={2}
//                 >
//                     {subtitle}
//                 </Text>
//             </View>
//         ) : false;

//         return (
//             <TouchableOpacity
//                 activeOpacity={1}
//                 style={touchaostyle}
//                 onPress={() => { if(id ==1 ) {action()} }}
//             >
//                 <View style={styles.shadow} />
//                 <View style={[styles.imageContainer, even ? styles.imageContainerEven : {}]}>
//                     {this.image}
//                     <View style={[styles.radiusMask, even ? styles.radiusMaskEven : {}]} />
//                 </View>
//                 {uppercaseTitle}

//             </TouchableOpacity>
//         );
//     }
// }