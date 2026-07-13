import React, { Component } from "react";
import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, ToastAndroid, Platform, Alert } from "react-native";
import styles from "../styles/login_css";
import Loader from "../components/Loader";
import { doGet, doPost } from '../networking/ApiHelper';
import { forgotPasswordUrl, resetPasswordUrl, validateConfirmationCodeUrl } from '../networking/Routes';
import CodeInput from 'react-native-confirmation-code-input';

export default class ForgotPassword extends Component {
    constructor(props) {
        super(props);

        this.state = {
            isLoading: false,
            emailAddress: "",
            step: 1,
            confirmationCode: "",
            newPassword: "",
            confirmNewPassword: "",
            showResendLink: false
        }

        this.confirmationCodeRef = React.createRef();
        this.resendLinkTimeout = null;
    }

    componentWillUnmount() {
        if(this.resendLinkTimeout)
            clearTimeout(this.resendLinkTimeout);
    }

    displayNotification(message) {
        if (Platform.OS === 'android') {
            ToastAndroid.showWithGravity(message, ToastAndroid.LONG, ToastAndroid.CENTER);
        } else {
            Alert.alert(message);
        }
    }

    async submit() {
        if (this.state.emailAddress.trim() == "") {
            this.displayNotification("An email address or phone number is required");
            return;
        }
        this.setState({ isLoading: true });
        let forgotPasswordResponse = await doPost(forgotPasswordUrl, this.state);
        this.setState({ isLoading: false });
        if (forgotPasswordResponse) {
            if (forgotPasswordResponse.responseCode == 99) {
                this.setState({ step: 2 });
                this.displayNotification("Password reset initiated successfully. Please check your mail for a confirmation code");
                this.resendLinkTimeout = setTimeout(() => {this.setState({showResendLink: true})}, 600000);
            } else this.displayNotification(forgotPasswordResponse.errorMessage);
        } else this.displayNotification("We are unable to reset your password at this time. Please try agian later");
    }

    async validateConfirmationCode(code) {
        if (!code) {
            this.displayNotification("A confirmation code is required");
            return;
        }

        if (code.trim() == "") {
            this.displayNotification("A confirmation code is required");
            return;
        }
        this.setState({ isLoading: true, confirmationCode: code });
        let validateCodeResponse = await doGet(`${validateConfirmationCodeUrl}/${code}/${this.state.emailAddress}`);
        this.setState({ isLoading: false });
        if (validateCodeResponse) {
            if (validateCodeResponse.responseCode == 99) {
                this.setState({ step: 3 });
            } else {
                this.setState({showResendLink: true});
                this.displayNotification(validateCodeResponse.errorMessage);
            }
        } else {
            this.setState({showResendLink: true});
            this.displayNotification("We are unable to process your request at this time. Please try agian later");
        }
    }

    async reset() {
        if (this.state.newPassword.trim() == "") {
            this.displayNotification("New password is required");
            return;
        }

        if (this.state.confirmNewPassword.trim() == "") {
            this.displayNotification("Confirm new password is required");
            return;
        }
        this.setState({ isLoading: true });
        let resetPasswordResponse = await doPost(resetPasswordUrl, this.state);
        this.setState({ isLoading: false });
        if (resetPasswordResponse) {
            if (resetPasswordResponse.responseCode == 99) {
                this.displayNotification("Password reset initiated successfully. Kindly login with new password");
                this.props.navigation.goBack();
            } else this.displayNotification(resetPasswordResponse.errorMessage);
        } else this.displayNotification("We are unable to reset your password at this time. Please try agian later");
    }

    renderView() {
        const defaultView = (
            <View style={styles.formGroup}>
                <Text style={styles.label}>Email Address/Phone Number</Text>
                <TextInput style={styles.textInput} onChangeText={(value) => this.setState({ emailAddress: value })} />
            </View>
        );
        switch (this.state.step) {
            case 1:
                return defaultView;
            case 2:
                return (
                    <>
                        <Text style={{ textAlign: "center", fontFamily: "Poppins-Regular", fontSize: 15, color: "#777" }}>Enter Confirmation Code</Text>
                        <CodeInput
                            ref={this.confirmationCodeRef}
                            secureTextEntry
                            activeColor='rgba(0, 0, 0, 1)'
                            inactiveColor='rgba(0, 0, 0, 1.3)'
                            autoFocus={false}
                            ignoreCase={true}
                            inputPosition='center'
                            size={50}
                            onFulfill={(code) => this.validateConfirmationCode(code)}
                            containerStyle={{ marginTop: 20, marginBottom: 30 }}
                            codeInputStyle={{ borderWidth: 1.5 }}
                        />
                        {
                            this.state.showResendLink ? (
                                <TouchableOpacity style={{ alignItems: 'center', justifyContent: 'center' }} onPress={() => this.submit()}>
                                    <Text style={{ textDecorationLine: "underline", color: "#000", fontFamily: "Poppins-Regular", fontSize: 13 }}>Resend confirmation code?</Text>
                                </TouchableOpacity>
                            ) : <></>
                        }
                        <View style={styles.clearFix} />
                    </>
                );
            case 3:
                return (
                    <>
                        <View style={styles.formGroup}>
                            <Text style={styles.label}>New Password</Text>
                            <TextInput style={styles.textInput} secureTextEntry onChangeText={(value) => this.setState({ newPassword: value })} />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.label}>Confirm New Password</Text>
                            <TextInput style={styles.textInput} secureTextEntry onChangeText={(value) => this.setState({ confirmNewPassword: value })} />
                        </View>
                    </>
                );
            default:
                return defaultView;
        }
    }

    renderSubmitButton() {
        const defaultButton = (
            <View style={styles.formGroup}>
                <TouchableOpacity style={styles.button} onPress={() => this.submit()}>
                    <Text style={styles.textWhite}>Submit</Text>
                </TouchableOpacity>
            </View>
        );
        switch (this.state.step) {
            case 1:
                return defaultButton;
            case 2:
                return <></>;
            case 3:
                return (
                    <View style={styles.formGroup}>
                        <TouchableOpacity style={styles.button} onPress={() => this.reset()}>
                            <Text style={styles.textWhite}>Reset Password</Text>
                        </TouchableOpacity>
                    </View>
                );
            default:
                return defaultButton;
        }
    }

    render() {
        const { goBack } = this.props.navigation;

        return (
            <View style={styles.container}>
                <View style={styles.imgContainer}>
                    <Image style={styles.img} source={require("../../public/images/forgot_password.jpg")} />
                </View>
                <ScrollView style={styles.main}>
                    <Text style={styles.textMd}>Forgot Password</Text>

                    {/* <View style={styles.formGroup}>
                        <Text style={styles.label}>Email Address/Phone Number</Text>
                        <TextInput style={styles.textInput} onChangeText={(value) => this.setState({ emailAddress: value })} />
                    </View>

                    <View style={styles.formGroup}>
                        <TouchableOpacity style={styles.button} onPress={() => this.submit()}>
                            <Text style={styles.textWhite}>Submit</Text>
                        </TouchableOpacity>
                    </View> */}
                    {this.renderView()}

                    {this.renderSubmitButton()}

                    <View style={styles.row}>
                        <TouchableOpacity onPress={() => goBack()}>
                            <Text style={styles.link}>Back to login</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.clearFix} />
                </ScrollView>
                <Loader show={this.state.isLoading} />
            </View>
        );
    }
}