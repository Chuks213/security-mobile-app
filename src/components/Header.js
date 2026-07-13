import * as React from "react";
import { View, Text, Image, Modal, TouchableOpacity, ScrollView, TextInput } from "react-native";
import styles from "../styles/header_css";
import { fetchCurrentUser } from "./HostMaster";
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { AuthContext } from "../Main";


const CustomHeader = (props) => {
    const defaultImageUri = require('../../public/images/avatar.jpg');
    const [firstName, setFirstName] = React.useState("");
    const [lastName, setLastName] = React.useState("");
    const [emailAddress, setEmailAddress] = React.useState("");
    const [profilePhoto, setProfilePhoto] = React.useState("https://reactnativecode.com/wp-content/uploads/2017/05/react_thumb_install.png");
    const [modalVisible, setModalVisible] = React.useState(false);
    const [isDefailtView, setIsDefaultView] = React.useState(true);
    const { signOut } = React.useContext(AuthContext);

    const getUser = async () => {
        const currentUser = await fetchCurrentUser();
        if (currentUser) {
            setFirstName(currentUser.firstName);
            setLastName(currentUser.lastName);
            setEmailAddress(currentUser.emailAddress);
            setProfilePhoto(currentUser.profilePhotoUrl);
        }
    }

    React.useEffect(() => {
        getUser();
    }, []);

    return (
        <View>
            <View style={styles.main}>
                {props.route.name === "Home" ? <Text style={styles.welcomeText}>Hello {firstName}!</Text> : <Text style={styles.welcomeText}>{props.route.name}</Text>}
                <TouchableOpacity style={styles.imageBox} onPress={() => setModalVisible(true)}>
                    <Image style={styles.imageResponsive} source={profilePhoto ? { uri: profilePhoto } : defaultImageUri} />
                </TouchableOpacity>
            </View>

            <Modal animationType="slide" transparent={true} box visible={modalVisible}>
                <View style={{ flex: 1 }}>
                    <View style={styles.modal}>
                        <View style={styles.modalHeader}>
                            <TouchableOpacity
                                style={styles.addButton}
                                onPress={() => {
                                    setModalVisible(false);
                                }}>
                                <FontAwesomeIcon icon={faArrowLeft} size={18} style={{ marginTop: 4.3 }} />
                            </TouchableOpacity>
                            <Text style={styles.modalText}>Profile Information</Text>
                            <View></View>
                        </View>
                        <ScrollView style={styles.modalBody}>
                            <View style={styles.fdRow}>
                                <View style={[styles.imageBox, styles.imageBoxBg]}>
                                    <Image style={[styles.imageResponsive, styles.imageResponsiveBg]} source={profilePhoto ? { uri: profilePhoto } : defaultImageUri} />
                                </View>
                                <TouchableOpacity style={styles.changePhotoLink} onPress={() => console.log("Change photo link clicked")}>
                                    <Text style={styles.darkText}>Change Photo</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.paddedView}>
                                {
                                    isDefailtView ? (
                                        <View>
                                            <Text style={styles.h5}>Personal Information</Text>
                                            <View style={styles.infoBox}>
                                                <View style={styles.formGroup}>
                                                    <Text style={styles.label}>Email Address</Text>
                                                    <TextInput style={styles.textInput} placeholder='Enter email address' defaultValue={emailAddress} />
                                                </View>
                                                <View style={styles.formGroup}>
                                                    <Text style={styles.label}>First Name</Text>
                                                    <TextInput style={styles.textInput} placeholder='Enter first name' defaultValue={firstName} />
                                                </View>
                                                <View style={styles.formGroup}>
                                                    <Text style={styles.label}>Last Name</Text>
                                                    <TextInput style={styles.textInput} placeholder='Enter last name' defaultValue={lastName} />
                                                </View>
                                                <View style={styles.formGroup}>
                                                    <TouchableOpacity style={styles.button} onPress={() => console.log("Update Information Clicked")}>
                                                        <Text style={styles.textWhite}>Update information</Text>
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        </View>
                                    ) : (
                                        <View>
                                            <Text style={styles.h5}>Update Password</Text>
                                            <View style={styles.infoBox}>
                                                <View style={styles.formGroup}>
                                                    <Text style={styles.label}>Old Password</Text>
                                                    <TextInput style={styles.textInput} secureTextEntry />
                                                </View>
                                                <View style={styles.formGroup}>
                                                    <Text style={styles.label}>New Password</Text>
                                                    <TextInput style={styles.textInput} secureTextEntry />
                                                </View>
                                                <View style={styles.formGroup}>
                                                    <Text style={styles.label}>Confirm New Password</Text>
                                                    <TextInput style={styles.textInput} secureTextEntry />
                                                </View>
                                                <View style={styles.formGroup}>
                                                    <TouchableOpacity style={styles.button} onPress={() => console.log("Done Clicked")}>
                                                        <Text style={styles.textWhite}>Done</Text>
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        </View>
                                    )
                                }

                                {
                                    isDefailtView ? (
                                        <TouchableOpacity style={styles.clickableItemHalf} onPress={() => setIsDefaultView(false)}>
                                            <Text style={styles.changePwdLink}>Change Password</Text>
                                        </TouchableOpacity>
                                    ) : (
                                        <TouchableOpacity style={styles.clickableItemHalf} onPress={() => setIsDefaultView(true)}>
                                            <Text style={styles.changePwdLink}>Update Personal Information</Text>
                                        </TouchableOpacity>
                                    )
                                }
                                <TouchableOpacity style={styles.clickableItem} onPress={() => signOut()}>
                                    <Text style={styles.logoutLink}>Logout</Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default CustomHeader;