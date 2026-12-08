import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerCategories: {
        gap: 12,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingRight: 18,
    },
    titleSection: {
        fontFamily: fonts.fontTitle,
        fontSize: 20,
        color: colors.colorPrimaryGreen,
    },
    linkSeeMore: {
        fontFamily: fonts.fontPrompt,
        fontSize: 15,
        color: colors.colorPrimaryGreen,
    },
    scrollContent: {
        paddingRight: 20,
        alignItems: "flex-start",
    },
    groupRowOne: {
        width: 356,
        height: 90,
        position: "relative",
    },
    spriteWrapOne: {
        width: 356,
        height: 67,
        marginTop: 4,
        overflow: "hidden",
    },
    spriteImgOne: {
        position: "absolute",
        width: "112.16%",
        height: "396.05%",
        left: "-5.71%",
        top: "-19.74%",
    },
    touchOverlayOne: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        flexDirection: "row",
    },
    groupRowTwo: {
        width: 300,
        height: 90,
        marginLeft: 6,
        position: "relative",
    },
    spriteWrapTwo: {
        width: 300,
        height: 75,
        overflow: "hidden",
    },
    spriteImgTwo: {
        position: "absolute",
        width: "150.67%",
        height: "401.33%",
        left: "-7.33%",
        top: "-145.33%",
    },
    touchOverlayTwo: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        flexDirection: "row",
    },
    categoryTouch: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 2,
    },
    categoryLabel: {
        fontSize: 12,
        color: colors.colorBlack,
    },
});
