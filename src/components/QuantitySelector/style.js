import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerQuantity: {
        backgroundColor: colors.colorBeige,
        height: 52,
        width: 150,
        borderRadius: 40,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        shadowColor: colors.colorBlack,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 5,
    },
    containerQuantitySmall: {
        backgroundColor: colors.colorLightBeige,
        height: 29,
        width: 68,
        paddingHorizontal: 8,
    },
    btnQty: {
        width: 30,
        height: 44,
        alignItems: "center",
        justifyContent: "center",
    },
    btnQtySmall: {
        width: 18,
        height: 26,
    },
    txtQtyAction: {
        fontFamily: fonts.fontBody,
        fontSize: 32,
        color: colors.colorWhite,
        lineHeight: 36,
    },
    txtQtyValue: {
        fontFamily: fonts.fontBody,
        fontSize: 32,
        color: colors.colorWhite,
        lineHeight: 38,
    },
    txtQtySmall: {
        fontSize: 16,
        color: colors.colorPrimaryGreen,
        lineHeight: 20,
    },
});
