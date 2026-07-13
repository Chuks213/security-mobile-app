import React, {useEffect} from 'react';
import {View} from 'react-native';
import styles from '../styles/loader_css';
import {MaterialIndicator} from 'react-native-indicators';
import { LogBox } from 'react-native';

const Loader = (props) => {
    useEffect(() => {
        LogBox.ignoreLogs(['Animated: `useNativeDriver`']);
    }, []);

    return(
        <View style={props.show ? (props.style ? styles.colorlessContainer : styles.container) : styles.hiddenContainer}>
            <MaterialIndicator color="#fff" animating={props.show} style={props.style} />
        </View>
    );
}

export default Loader;

