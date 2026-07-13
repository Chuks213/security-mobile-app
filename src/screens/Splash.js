import React, {Component} from 'react';
import {View, ImageBackground} from 'react-native';
import styles from '../styles/splash_css';
import Loader from '../components/Loader';

export default class Splash extends Component {
    render() {
        return(
            <View style={styles.container}>
                <ImageBackground style={styles.appLogo} resizeMode="cover" source={require("../../public/images/security_mobile_app_logo_half.png")} />
                <Loader show={true} style={styles.loader} />
            </View>
        );
    }
}