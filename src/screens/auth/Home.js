import * as React from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput, ToastAndroid, Platform, Alert, SafeAreaView } from 'react-native';
import styles from '../../styles/home_css';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';


const Home = (props) => {
    const [state, setState] = React.useState({
        modalVisible: false,
        checkedOption: 0
    });

    const setModalVisible = (action) => {
        setState({ ...state, modalVisible: action });
    }

    return (
        <SafeAreaView style={styles.main}>
            <View style={styles.outerBtnCover}>
                <TouchableOpacity
                    style={[styles.btnBg]}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={styles.btnText}>Go Live</Text>
                </TouchableOpacity>
            </View>


            <Modal
                animationType="slide"
                transparent={true}
                box
                visible={state.modalVisible}
                onRequestClose={() => {
                    setState({ ...state });
                }}>
                <View style={{ flex: 1, backgroundColor: "rgba(0, 0, 0, 0.2)" }}>
                    <View style={styles.modal}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalText}>Select Go-live Mode</Text>
                            <TouchableOpacity
                                style={styles.addButton}
                                onPress={() => {
                                    setModalVisible(!state.modalVisible);
                                }}>
                                <FontAwesomeIcon icon={faTimes} size={18} />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.hr}></View>
                        <View style={styles.modalBody}>
                            {
                                ["Audio", "Video"].map((data, key) => {
                                    return (
                                        <View style={[styles.formGroup, styles.fdRow, styles.space10]} key={key}>
                                            <TouchableOpacity style={[styles.btnRadio, state.checkedOption == key ? styles.btnRadioChecked : null]} onPress={() => setState({...state, checkedOption: key})}></TouchableOpacity>
                                            <Text style={[styles.label, styles.alignCenterFd]}>{data}</Text>
                                        </View>
                                    )
                                })
                            }

                            <View style={styles.formGroup}>
                                <TouchableOpacity style={styles.button}>
                                    <Text style={styles.textWhite}>Done</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

export default Home;