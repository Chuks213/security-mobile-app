import React, { Component } from 'react';
import { 
    SafeAreaView, 
    View, 
    Image, 
    TextInput, 
    Text, 
    TouchableOpacity, 
    PermissionsAndroid, 
    ToastAndroid, 
    Alert, 
    Modal,
    ScrollView
 } from 'react-native';
import styles from '../../styles/friends_css';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faArrowAltCircleDown, faArrowDown, faDiceTwo, faPlusCircle, faRecordVinyl } from '@fortawesome/free-solid-svg-icons';
import Colors from '../../styles/Colors';
import Contacts from "react-native-contacts";

export default class Friends extends Component {
    constructor(props) {
        super(props);

        this.state = {
            showSearchResultsPane: false,
            searchText: "",
            permissionGranted: false,
            contactList: [],
            modalVisible: false
        }
    }

    setModalVisible = visible => {
        this.setState({ modalVisible: visible });
    }

    componentDidMount() {
        //TODO... Put permission for IOS and wrap in if else statement based on Platform...
        PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
            {
                'title': 'Contacts',
                'message': 'This app would like to view your contacts.',
                'buttonPositive': 'Please accept bare mortal'
            }
        ).then(() => {
            console.log("Contact permission granted...");
            this.setState({permissionGranted: true});
        }).catch(err => {
            console.log("An error occurred while trying to grant contact permission");
            console.log(err);
        });
    }

    handleTextChange(textInput) {
        if (textInput && textInput.trim() != "") {
            this.setState({ showSearchResultsPane: true, searchText: textInput });
        } else {
            this.setState({ showSearchResultsPane: false, searchText: "" });
        }
    }

    addFromContacts() {
        if(this.state.permissionGranted) {
            Contacts.getAll().then((contacts) => {

                // work with contacts
                let people = [];
                for(let i = 0; i < contacts.length; i++) {
                    const person = {name: contacts[i].displayName};
                    people.push(person);

                }
                // people.sort();

                // console.log(people);
                this.setState({contactList: people});
            }).catch((e) => {
                    console.log(e);
            })
        }else {
            this.displayNotification("Unable to access contacts. Please modify from settings");
        }
    }

    displayNotification = (message) => {
        if (Platform.OS === 'android') {
          ToastAndroid.showWithGravity(message, ToastAndroid.LONG, ToastAndroid.CENTER);
        } else {
            Alert.alert(message);
        }
    }

    render() {
        const { modalVisible } = this.state;

        return (
            <SafeAreaView style={styles.body}>
                <View style={styles.searchPane}>
                    <TextInput style={styles.textInput} placeholder="Search for friends by Email/Phone No" onChangeText={(value) => this.handleTextChange(value)} />
                </View>
                {
                    this.state.showSearchResultsPane ?
                        (
                            <View style={styles.resultDetailsPane}>
                                <View style={styles.resultItem}>
                                    <Text style={styles.resultItemText}>{this.state.searchText}</Text>
                                    <TouchableOpacity onPress={() => console.log("Invite clicked")}>
                                        <Text style={styles.btnText}>Invite</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ) :
                        (
                            <View>
                                <Text style={styles.noFriendsLabel}>No friends here yet</Text>
                                <TouchableOpacity style={styles.addFromContact} onPress={() => { this.addFromContacts(), this.setModalVisible(true) }} >
                                    <FontAwesomeIcon icon={faPlusCircle} size={20} style={{ color: Colors.primary, marginRight: 10 }} />
                                    <Text style={styles.addFromContactText}>Add from contacts</Text>
                                </TouchableOpacity>

                                {/* <Image style={styles.img} source={require("../../../public/images/no_friends.jpg")} /> */}
                                {/* Modal here */}
                                <Modal
                                    animationType='slide'
                                    transparent={true}
                                    visible={modalVisible}
                                    onRequestClose={() => {
                                        Alert.alert('Modal has been closed');
                                        this.setModalVisible(!visible)
                                    }}
                                >
                                    <View style={styles.centeredView}>
                                        <Text style={styles.contactHeading}> Contacts </Text>
                                        <View style={styles.modalView}>
                                            {/* {this.state.contactList.map((record, index) => {
                                                return (
                                                    <View key={index}> <Text>{record.name}</Text> </View>
                                                )
                                            })} */}
                                            {/* <Text> {
                                                this.state.contactList.map((record, index) => {
                                                    return (
                                                        <View key={index} style={{ width: '100%' }}>
                                                            <View style={styles.modalText}> 
                                                                <Text style={styles.textStyle}> {record.name} </Text>
                                                                <TouchableOpacity><Text style={{color: Colors.primary}}>Invite</Text></TouchableOpacity>
                                                            </View>
                                                        </View>
                                                    )
                                                })} 
                                            </Text> */}
                                            <ScrollView style={{width: '100%'}}>
                                                {this.state.contactList.map((record, index) => {
                                                    return (
                                                        <View style={styles.modalText} key={index}>
                                                            <Text style={styles.textStyle}>{record.name}</Text>
                                                            <TouchableOpacity><Text style={{color: Colors.primary}}>Invite</Text></TouchableOpacity>
                                                        </View>
                                                    )
                                                })}
                                            </ScrollView>
                                            <TouchableOpacity
                                                onPress={() => this.setModalVisible(!modalVisible)}
                                            >
                                                <FontAwesomeIcon icon={faArrowDown} size={20} style={ styles.button } />
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </Modal>
                            </View>
                        )
                }
            </SafeAreaView>
        );
    }
}