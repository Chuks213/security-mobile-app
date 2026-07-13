import React, { useState, useContext, useEffect } from "react";
import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, ToastAndroid, Platform, Alert } from "react-native";
import styles from "../styles/login_css";
import Loader from "../components/Loader";
import { AuthContext } from "../Main";


const Login = (props) => {
    const { signIn } = useContext(AuthContext);
    const [isLoading, setIsLoading] = useState(false);
    const { navigate } = props.navigation;
    const [state, setState] = useState({
        emailAddress: "",
        password: ""
    });

    const login = async () => {
        if(state.emailAddress.trim() == "" || state.password.trim() == "") {
            displayNotification("Please fill all fields to continue");
            return;
        }

        setIsLoading(true);
        let isSignedIn = await signIn(state);
        if(!isSignedIn) setIsLoading(false);
    }

    const displayNotification = (message) => {
        if (Platform.OS === 'android') {
          ToastAndroid.showWithGravity(message, ToastAndroid.LONG, ToastAndroid.CENTER);
        } else {
            Alert.alert(message);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.imgContainer}>
                <Image style={styles.img} source={require("../../public/images/login_img.jpg")} />
            </View>
            <ScrollView style={styles.main}>
                <Text style={styles.textBg}>Login</Text>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Email Address/Phone Number</Text>
                    <TextInput style={styles.textInput} onChangeText={(value) => setState({...state, emailAddress: value})} />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Password</Text>
                    <TextInput style={styles.textInput} secureTextEntry onChangeText={(value) => setState({...state, password: value})} />
                </View>

                <View style={styles.formGroup}>
                    <TouchableOpacity style={styles.button} onPress={() => login()}>
                        <Text style={styles.textWhite}>Submit</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.row}>
                    <TouchableOpacity onPress={() => { navigate("ForgotPassword"); }}>
                        <Text style={styles.link}>Forgot Password</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => { navigate("Register"); }}>
                        <Text style={styles.link}>Create Account</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.clearFix} />
            </ScrollView>
            <Loader show={isLoading} />
        </View>
    );
}

export default Login;