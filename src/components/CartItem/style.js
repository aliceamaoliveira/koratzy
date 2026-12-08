import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    wrapper: {
        paddingHorizontal: 22,
    },
    containerItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
    },
    imageWrap: {
        width: 105,
        height: 101,
        borderRadius: 10,
        overflow: "hidden",
    },
    imgProduct: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    infoWrap: {
        flex: 1,
        marginLeft: 18,
        gap: 6,
    },
    titleProduct: {
        fontFamily: fonts.fontTitle,
        fontSize: 14,
        color: colors.colorPrimaryGreen,
    },
    priceProduct: {
        fontFamily: fonts.fontTitle,
        fontSize: 14,
        color: colors.colorPrimaryGreen,
    },
    controlsRow: {
        marginTop: 4,
    },
    btnTrash: {
        width: 28,
        height: 28,
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "flex-end",
        marginBottom: 14,
    },
    trashHandle: {
        width: 7,
        height: 3,
        borderTopWidth: 1.8,
        borderLeftWidth: 1.8,
        borderRightWidth: 1.8,
        borderColor: colors.colorPrimaryGreen,
        borderTopLeftRadius: 2,
        borderTopRightRadius: 2,
    },
    trashLid: {
        width: 18,
        height: 2,
        backgroundColor: colors.colorPrimaryGreen,
        borderRadius: 1,
    },
    trashBody: {
        width: 14,
        height: 14,
        borderWidth: 1.8,
        borderTopWidth: 0,
        borderColor: colors.colorPrimaryGreen,
        borderBottomLeftRadius: 3,
        borderBottomRightRadius: 3,
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
        paddingVertical: 2,
    },
    trashLine: {
        width: 1.6,
        height: 7,
        backgroundColor: colors.colorPrimaryGreen,
        borderRadius: 1,
    },
    divider: {
        height: 1,
        backgroundColor: colors.colorDivider,
        marginHorizontal: 18,
    },
});
