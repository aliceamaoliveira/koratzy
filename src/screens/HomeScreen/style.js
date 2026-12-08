import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    scrollView: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    containerHomeScreen: {
        paddingBottom: 24,
    },
    topHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 19,
        paddingTop: 10,
    },
    logoWrap: {
        width: 97,
        height: 30,
        overflow: "hidden",
    },
    logoHome: {
        position: "absolute",
        width: "125.26%",
        height: "194.44%",
        left: "-11.75%",
        top: "-41.67%",
    },
    cartBadge: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: colors.colorCream,
        borderWidth: 1,
        borderColor: colors.colorCartBadgeBorder,
        alignItems: "center",
        justifyContent: "center",
    },
    cartIcon: {
        width: 25,
        height: 25,
        opacity: 0.5,
        resizeMode: "contain",
    },
    locationRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        marginTop: 2,
    },
    locationIcon: {
        width: 17,
        height: 17,
        opacity: 0.9,
        resizeMode: "contain",
    },
    locationText: {
        fontFamily: fonts.fontBody,
        fontSize: 15,
        color: colors.colorForestGreen,
    },
    searchContainer: {
        height: 45,
        marginHorizontal: 19,
        marginTop: 14,
        borderRadius: 40,
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorSearchBorder,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        gap: 10,
    },
    searchIcon: {
        width: 15,
        height: 15,
        opacity: 0.5,
        resizeMode: "contain",
    },
    searchInput: {
        flex: 1,
        fontFamily: fonts.fontBody,
        fontSize: 15,
        color: colors.colorBlack,
        paddingVertical: 0,
    },
    filterIcon: {
        width: 25,
        height: 25,
        opacity: 0.5,
        resizeMode: "contain",
    },
    bannerWrap: {
        paddingHorizontal: 19,
        marginTop: 20,
    },
    sectionWrap: {
        paddingLeft: 19,
        marginTop: 20,
    },
});
