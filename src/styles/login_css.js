import { StyleSheet } from "react-native"
import Colors from "./Colors";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light,
        paddingTop: 2,
        paddingBottom: 2
    },

    imgContainer: {
        maxHeight: "35%"
    },

    img: {
        maxWidth: "100%",
        maxHeight: "100%"
    },

    main: {
        padding: 20
    },

    textBg: {
        fontSize: 35,
        fontFamily: "Poppins-Regular",
        textAlign: "center",
        textTransform: "uppercase",
        paddingBottom: 7,
        color: Colors.black
    },

    textMd: {
        fontSize: 28,
        fontFamily: "Poppins-Regular",
        textAlign: "center",
        textTransform: "uppercase",
        paddingBottom: 7,
        color: Colors.black
    },

    textInput: {
        backgroundColor: Colors.lighter,
        color: "#000",
        fontFamily: "Poppins-Regular",
        fontSize: 13,
        borderWidth: 1,
        borderColor: "rgba(0, 0, 0, 0.5)"
    },

    formGroup: {
        paddingTop: 10,
        paddingBottom: 10
    },

    label: {
        paddingBottom: 5,
        fontSize: 14,
        fontFamily: "Poppins-Regular"
    },

    button: {
        backgroundColor: Colors.primaryLight,
        padding: 15,
        borderRadius: 10,
        borderWidth:1,
        borderColor:'rgba(0, 0 , 0, 0.5)',
        alignItems:'center',
        justifyContent:'center',
    },

    textWhite: {
        color: Colors.white,
        fontFamily: "Poppins-Regular",
        fontSize: 15
    },

    row: {
        paddingTop: 10,
        paddingBottom: 10,
        flexDirection: "row",
        justifyContent: "space-around"
    },

    link: {
        fontFamily: "Poppins-Regular",
        fontSize: 14,
        color: Colors.primaryLight
    },

    clearFix: {
        height: 10
    }
});

export default styles;