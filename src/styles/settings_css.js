import { StyleSheet } from "react-native";
import AppColor from './Colors';

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: AppColor.light,
        paddingLeft: 10,
        paddingRight: 10,
        paddingTop: 30
    },

    formGroup: {
        padding: 22,
        flexDirection: "row",
        marginBottom: 25
    },

    jdBetween: {
        justifyContent: "space-between"
    },

    label: {
        // paddingBottom: 5,
        fontSize: 16,
        fontFamily: "Poppins-Regular",
        color: AppColor.black
    },

    button: {
        backgroundColor: AppColor.primary,
        padding: 15,
        borderWidth: 1,
        borderColor: 'rgba(0, 0 , 0, 0.5)',
        alignItems: 'center',
        justifyContent: 'center',
        borderTopLeftRadius: 15,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15
    },

    card: {
        backgroundColor: AppColor.light,
        borderRadius: 8
    },

    boxShadowIOS: {
        shadowColor: AppColor.lightShadow,
        shadowOffset: {
            width: -2,
            height: 4
        },
        shadowOpacity: 3,
        shadowRadius: 4
    },

    boxShadowAndroid: {
        elevation: 4,
        shadowColor: AppColor.lightShadow
    },

    deactivateAccountLink: {
        color: AppColor.danger,
        fontSize: 16,
        fontWeight: "600"
    },

    link: {
        color: AppColor.primary,
        fontSize: 16,
        fontWeight: "600"
    }
});

export default styles;