import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    cardRow: {
        flexDirection: "row",
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: colors.colorDivider,
        alignItems: "center",
    },
    imageWrap: {
        width: 105,
        height: 102,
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
        marginLeft: 14,
        justifyContent: "space-between",
        minHeight: 102,
    },
    titleProduct: {
        fontFamily: fonts.fontTitle,
        fontSize: 14,
        color: colors.colorPrimaryGreen,
    },
    descriptionProduct: {
        fontFamily: fonts.fontBody,
        fontSize: 13,
        color: colors.colorBlack,
        opacity: 0.5,
        marginTop: 2,
        lineHeight: 18,
    },
    bottomRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 6,
    },
    priceProduct: {
        fontFamily: fonts.fontTitle,
        fontSize: 14,
        color: colors.colorPrimaryGreen,
    },
    btnAdd: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: colors.colorMintGreen,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: colors.colorBlack,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 6,
        elevation: 6,
    },
    plusHorizontal: {
        position: "absolute",
        width: 14,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.colorWhite,
    },
    plusVertical: {
        position: "absolute",
        width: 4,
        height: 14,
        borderRadius: 2,
        backgroundColor: colors.colorWhite,
    },
});
