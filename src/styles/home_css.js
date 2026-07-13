import {StyleSheet} from 'react-native';
import AppColor from './Colors';

const styles = StyleSheet.create({
    main: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: AppColor.light
    },

    outerBtnCover: {
        // width: 30,
        borderWidth: 10,
        borderColor: AppColor.danger,
        borderRadius: 100,
        marginTop: 50
    },

    btnBg: {
        width: 150,
        height: 150,
        // marginTop: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100,
        backgroundColor: AppColor.danger,
        borderWidth: 10,
        borderColor: AppColor.light
    },

    btnStart: {
        backgroundColor: AppColor.success
    },

    btnText: {
        color: "#FFFFFF",
        fontSize: 23,
        fontFamily: "Poppins-Regular"
    },

    smallestRound: {
        width: 90,
        height: 90,
        backgroundColor: AppColor.dark
    },

    modal: {
        height: '40%',
        marginTop: 'auto',
        backgroundColor: AppColor.lighter,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        padding: 20
    },

    modalHeader: {
        justifyContent: "space-between",
        flexDirection: "row",
        marginBottom: 5,
        borderBottomColor: AppColor.dark
    },

    modalText: {
        fontSize: 17,
        fontWeight: "600",
        color: AppColor.black,
        textTransform: "uppercase"
    },

    modalBody: {
        marginTop: 5
    },

    hr: {
        height: 1.5, 
        backgroundColor: AppColor.danger, 
        marginTop: 10, 
        marginBottom: 10
    },

    textInput: {
        backgroundColor: AppColor.lighter,
        color: "#000",
        fontFamily: "Poppins-Regular",
        fontSize: 13,
        borderWidth: 1.2,
        borderColor: AppColor.lightGrey,
        borderRadius: 10,
    },

    darkModeTextInput: {
        backgroundColor: AppColor.dark,
        borderColor: AppColor.light,
        color: AppColor.white
    },

    fdRow: {
        flexDirection: "row"
    },

    alignCenterFd: {
        alignSelf: 'center'
    },

    formGroup: {
        paddingTop: 3,
        paddingBottom: 10,
    },

    label: {
        // paddingBottom: 5,
        fontSize: 14,
        fontFamily: "Poppins-Regular",
        color: AppColor.black
    },

    button: {
        backgroundColor: AppColor.primaryLight,
        padding: 15,
        borderWidth:1,
        borderColor:'rgba(0, 0 , 0, 0.5)',
        alignItems:'center',
        justifyContent:'center',
        borderRadius: 10
    },

    textWhite: {
        color: "#fff",
        fontFamily: "Poppins-Regular",
        fontSize: 15
    },

    space10: {
        marginBottom: 10
    },

    btnRadio: {
        width: 30,
        height: 30,
        borderRadius: 100,
        backgroundColor: AppColor.light,
        borderWidth: 5,
        borderColor: AppColor.dark,
        marginRight: 15
    },

    btnRadioChecked: {
        backgroundColor: AppColor.danger
    },
});

export default styles;