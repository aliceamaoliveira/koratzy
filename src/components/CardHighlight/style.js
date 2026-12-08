import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    cardContainer: {
        width: 165,
        height: 229,
        borderRadius: 20,
        backgroundColor: colors.colorWhite,
        overflow: "hidden",
    },
    imageContainer: {
        width: 165,
        height: 124,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: "hidden",
    },
    imgProduct: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    textContainer: {
        paddingHorizontal: 8,
        paddingTop: 8,
        gap: 2,
    },
    titleProduct: {
        fontFamily: fonts.fontPrompt,
        fontSize: 12,
        color: colors.colorOliveText,
    },
    priceProduct: {
        fontFamily: fonts.fontTitle,
        fontSize: 14,
        color: colors.colorPrimaryGreen,
    },
    descriptionProduct: {
        fontFamily: fonts.fontPrompt,
        fontSize: 10,
        color: colors.colorOliveText,
        opacity: 0.5,
        lineHeight: 14,
    },
});
