import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    btnPrimary: {
        backgroundColor: colors.colorForestGreen,
        height: 61,
        width: 327,
        borderRadius: 40,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        position: "relative",
    },
    iconBtn: {
        position: "absolute",
        left: 39,
        width: 25,
        height: 25,
        opacity: 0.5,
        resizeMode: "contain",
    },
    txtBtnPrimary: {
        fontFamily: fonts.fontBody,
        fontSize: 16,
        color: colors.colorWhite,
        textAlign: "center",
    },
});
