import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    containerStartScreen: {
        flex: 1,
        backgroundColor: colors.colorDarkGreen,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 32,
    },
    accessibilityBtn: {
        position: "absolute",
        top: 44,
        right: 24,
    },
    accessibilityIcon: {
        width: 29,
        height: 29,
        resizeMode: "contain",
    },
    logoStart: {
        width: 245,
        height: 90,
        resizeMode: "contain",
        marginBottom: 80,
    },
    formContainer: {
        width: 311,
        gap: 24,
    },
    inputBox: {
        height: 41,
        width: 311,
        borderRadius: 40,
        borderWidth: 1,
        borderColor: colors.colorInputBorder,
        backgroundColor: colors.colorDarkGreen,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        gap: 8,
    },
    inputIconUser: {
        width: 21,
        height: 21,
        resizeMode: "contain",
    },
    inputIconLock: {
        width: 20,
        height: 20,
        resizeMode: "contain",
    },
    inputField: {
        flex: 1,
        color: colors.colorWhite,
        fontSize: 12,
    },
    forgotBtn: {
        alignSelf: "flex-end",
        marginTop: -12,
    },
    btnLogin: {
        width: 148,
        height: 44,
        borderRadius: 40,
        backgroundColor: "#254E34",
        borderWidth: 1,
        borderColor: "#3A6E4D",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 26,
        shadowColor: colors.colorBlack,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    txtBtnLogin: {
        color: colors.colorWhite,
        fontSize: 14,
    },
    signupRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: 246,
        marginTop: 28,
    },
    txtSmall: {
        color: colors.colorWhite,
        fontSize: 11,
    },
    dividerRow: {
        flexDirection: "row",
        alignItems: "center",
        width: 340,
        gap: 14,
        marginTop: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: colors.colorWhite,
    },
    txtSocialTitle: {
        color: colors.colorWhite,
        fontSize: 11,
        marginTop: 18,
    },
    socialRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: 168,
        marginTop: 28,
    },
    socialBtn: {
        alignItems: "center",
        justifyContent: "center",
    },
    appleIcon: {
        width: 31,
        height: 36,
        resizeMode: "contain",
    },
    instagramIcon: {
        width: 50,
        height: 50,
        resizeMode: "contain",
    },
    googleIcon: {
        width: 25,
        height: 25,
        resizeMode: "contain",
    },
});
