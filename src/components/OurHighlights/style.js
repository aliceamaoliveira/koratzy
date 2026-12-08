import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container: {
        gap: 16,
    },
    textOurHighlights: {
        fontFamily: fonts.fontTitle,
        fontSize: 20,
        color: colors.colorPrimaryGreen,
    },
    containerProducts: {
        flexDirection: "row",
        gap: 14,
        paddingRight: 20,
    },
});
