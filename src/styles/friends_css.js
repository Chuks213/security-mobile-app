import { StyleSheet } from "react-native";
import AppColor from "./Colors";

const styles = StyleSheet.create({
    body: {
        flex: 1,
        backgroundColor: AppColor.light
    },

    img: {
        maxWidth: "100%",
        maxHeight: "100%"
    },

    searchPane: {
        height: 60,
        marginTop: 2,
        padding: 5
    },

    textInput: {
        backgroundColor: AppColor.lighter,
        color: AppColor.dark,
        fontFamily: "Poppins-Regular",
        fontSize: 13,
        borderWidth: 1,
        borderColor: AppColor.lightGrey,
        paddingLeft: 10,
        paddingRight: 10,
        borderRadius: 25
    },

    resultPane: {
        position: "relative",
        backgroundColor: 'blue'
    },

    noFriendsLabel: {
        position: "absolute",
        top: 20,
        left: 10,
        color: AppColor.dark,
        zIndex: 1,
        fontSize: 18,
        fontFamily: "Poppins-Regular"
    },

    addFromContact: {
        position: "absolute",
        top: 60,
        left: 10,
        zIndex: 2,
        flexDirection: "row"
    },

    addFromContactText: {
        color: AppColor.primary
    },

    resultItem: {
        flexDirection: "row",
        justifyContent: "space-between"
    },

    resultDetailsPane: {
        padding: 10
    },

    resultItemText: {
        fontSize: 18
    },

    btnText: {
        color: AppColor.primary
    },

    // The Modal
    centeredView: {
        flex: 1,
        // alignItems: "center"
    },

    contactHeading: {
        textAlign: 'center',
        padding: 15,
        fontWeight: 'bold',
        backgroundColor: 'white',
        width: '100%'
    },

    modalView: {
        backgroundColor: "white",
        width: '100%',
        height: '100%',
        justifyContent: "space-between",
        alignItems: 'flex-start',
    },

    modalText: {
        marginBottom: 2,
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        padding: 10
    },
    
    textStyle: {
        // color: "white",
    },
    
    button: {
        color: AppColor.primary,
        marginBottom: 60,
        marginTop: 20,
        marginLeft: '50%'
    }
    
});

export default styles;