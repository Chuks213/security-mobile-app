import * as React from "react";
import { SafeAreaView, View, Text, TouchableOpacity, Switch, useColorScheme, Platform } from "react-native";
import styles from "../../styles/settings_css";
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faAddressBook, faBan, faQuestion } from '@fortawesome/free-solid-svg-icons';
import Colors from "../../styles/Colors";

const Settings = (props) => {
    const isDarkMode = useColorScheme() === 'dark';
    const [isDarkModeEnabled, setIsDarkModeEnabled] = React.useState(false);
    const [isLocationSharingEnabled, setIsLocationSharingEnabled] = React.useState(false);

    const toggleColorSwitch = () => setIsDarkModeEnabled(previousState => !previousState);

    const toggleLocationSwitch = () => setIsLocationSharingEnabled(previousState => !previousState);

    return (
        <SafeAreaView style={styles.main}>
            <View style={[styles.formGroup, styles.card, styles.jdBetween, Platform.OS === 'android' ? styles.boxShadowAndroid : styles.boxShadowIOS]}>
                <Text style={[styles.label, isDarkMode ? styles.lightText : null]}>Use dark mode</Text>
                <Switch
                    trackColor={{ false: "#767577", true: "#CCCCCC" }}
                    thumbColor={isDarkModeEnabled ? "#00B74A" : "#f4f3f4"}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleColorSwitch}
                    value={isDarkModeEnabled}
                />
            </View>

            <View style={[styles.formGroup, styles.card, styles.jdBetween, Platform.OS === 'android' ? styles.boxShadowAndroid : styles.boxShadowIOS]}>
                <Text style={[styles.label, isDarkMode ? styles.lightText : null]}>Share live location with friends</Text>
                <Switch
                    trackColor={{ false: "#767577", true: "#CCCCCC" }}
                    thumbColor={isLocationSharingEnabled ? "#00B74A" : "#f4f3f4"}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleLocationSwitch}
                    value={isLocationSharingEnabled}
                />
            </View>

            <View style={[styles.formGroup, styles.card, Platform.OS === 'android' ? styles.boxShadowAndroid : styles.boxShadowIOS]}>
                <TouchableOpacity style={{flexDirection: "row"}} onPress={() => {console.log("Faqs Clicked")}}>
                    <FontAwesomeIcon icon={faQuestion} size={20} style={{ marginTop: 2, marginRight: 18, color: Colors.primary }} />
                    <Text style={[styles.label, styles.link]}>Faqs</Text>
                </TouchableOpacity>
            </View>

            <View style={[styles.formGroup, styles.card, Platform.OS === 'android' ? styles.boxShadowAndroid : styles.boxShadowIOS]}>
                <TouchableOpacity style={{flexDirection: "row"}} onPress={() => {console.log("Contact Support Clicked")}}>
                    <FontAwesomeIcon icon={faAddressBook} size={20} style={{ marginTop: 2, marginRight: 18, color: Colors.primary }} />
                    <Text style={[styles.label, styles.link]}>Contact Support</Text>
                </TouchableOpacity>
            </View>

            <View style={[styles.formGroup, styles.card, Platform.OS === 'android' ? styles.boxShadowAndroid : styles.boxShadowIOS]}>
                <TouchableOpacity style={{flexDirection: "row"}} onPress={() => {console.log("Deactivate Account Clicked")}}>
                    <FontAwesomeIcon icon={faBan} size={20} style={{ marginTop: 2, marginRight: 18, color: Colors.danger }} />
                    <Text style={[styles.label, styles.deactivateAccountLink]}>Deactivate Account</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

export default Settings;