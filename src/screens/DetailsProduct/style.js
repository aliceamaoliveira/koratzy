import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerDetailsProduct: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    scrollContent: {
        paddingBottom: 24,
    },
    heroContainer: {
        width: "100%",
        height: 310,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        overflow: "hidden",
        position: "relative",
    },
    heroImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    backCircleBtn: {
        position: "absolute",
        top: 34,
        left: 19,
        width: 35,
        height: 35,
        borderRadius: 17.5,
        backgroundColor: colors.colorCircleGray,
        alignItems: "center",
        justifyContent: "center",
    },
    arrowChevron: {
        width: 10,
        height: 10,
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderColor: colors.colorPrimaryGreen,
        transform: [{ rotate: "45deg" }],
        marginRight: 4,
    },
    arrowStem: {
        position: "absolute",
        width: 15,
        height: 2,
        backgroundColor: colors.colorPrimaryGreen,
        borderRadius: 1,
    },
    favoriteCircleBtn: {
        position: "absolute",
        top: 28,
        right: 22,
        width: 35,
        height: 35,
        borderRadius: 17.5,
        backgroundColor: colors.colorCircleGray,
        alignItems: "center",
        justifyContent: "center",
    },
    favoriteCircleBtnActive: {
        backgroundColor: colors.colorYellow,
    },
    favIconWrap: {
        width: 30,
        height: 26,
        overflow: "hidden",
    },
    favIcon: {
        position: "absolute",
        width: "243.26%",
        height: "162.38%",
        left: "-74.72%",
        top: "-34.67%",
    },
    detailsBody: {
        paddingHorizontal: 24,
        paddingTop: 28,
    },
    textTitle: {
        fontFamily: fonts.fontTitle,
        fontSize: 24,
        color: colors.colorPrimaryGreen,
    },
    textDescription: {
        fontFamily: fonts.fontBody,
        fontSize: 13,
        lineHeight: 19,
        color: colors.colorForestGreen,
        opacity: 0.7,
        marginTop: 14,
    },
    textPrice: {
        fontFamily: fonts.fontTitle,
        fontSize: 24,
        color: colors.colorPrimaryGreen,
        marginTop: 18,
    },
    ratingRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 4,
        marginTop: 4,
    },
    starIcon: {
        width: 12,
        height: 11,
        resizeMode: "contain",
    },
    ratingValue: {
        fontFamily: fonts.fontBody,
        fontSize: 13,
        color: colors.colorBlack,
        opacity: 0.5,
    },
    ratingCount: {
        fontFamily: fonts.fontBody,
        fontSize: 13,
        color: colors.colorBlack,
        opacity: 0.5,
    },
    qtyWrap: {
        marginTop: 4,
    },
    extrasSection: {
        marginTop: 26,
        gap: 16,
    },
    extrasTitle: {
        fontFamily: fonts.fontPrompt,
        fontSize: 12,
        color: colors.colorOliveText,
        marginBottom: 2,
    },
    extraRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    checkbox: {
        width: 13,
        height: 14,
        borderWidth: 1,
        borderColor: colors.colorBlack,
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxChecked: {
        borderColor: colors.colorForestGreen,
        backgroundColor: colors.colorForestGreen,
    },
    checkboxInner: {
        width: 6,
        height: 6,
        backgroundColor: colors.colorWhite,
    },
    extraLabel: {
        fontFamily: fonts.fontBody,
        fontSize: 13,
        color: colors.colorBlack,
    },
    footerAction: {
        paddingBottom: 28,
        paddingTop: 10,
        backgroundColor: colors.colorCream,
    },
});
