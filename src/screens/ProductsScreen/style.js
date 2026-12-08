import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 22,
        paddingTop: 24,
        paddingBottom: 16,
    },
    headerLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    },
    backBtn: {
        width: 24,
        height: 24,
        justifyContent: "center",
        position: "relative",
    },
    arrowChevron: {
        width: 10,
        height: 10,
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderColor: colors.colorPrimaryGreen,
        transform: [{ rotate: "45deg" }],
        marginLeft: 2,
    },
    arrowStem: {
        position: "absolute",
        left: 2,
        width: 16,
        height: 2,
        backgroundColor: colors.colorPrimaryGreen,
        borderRadius: 1,
    },
    headerTitle: {
        fontFamily: fonts.fontTitle,
        fontSize: 20,
        color: colors.colorPrimaryGreen,
    },
    searchIcon: {
        width: 19,
        height: 19,
        opacity: 0.5,
        resizeMode: "contain",
    },
    searchBar: {
        marginHorizontal: 20,
        marginBottom: 12,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorSearchBorder,
        paddingHorizontal: 14,
        justifyContent: "center",
    },
    searchInput: {
        fontFamily: fonts.fontBody,
        fontSize: 13,
        color: colors.colorBlack,
    },
    filterContainer: {
        height: 44,
    },
    filterScroll: {
        paddingHorizontal: 20,
        gap: 8,
        alignItems: "center",
    },
    filterPill: {
        height: 31,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.colorDeepGreen,
        backgroundColor: colors.colorCream,
        alignItems: "center",
        justifyContent: "center",
    },
    filterPillActive: {
        backgroundColor: colors.colorDeepGreen,
    },
    filterText: {
        fontFamily: fonts.fontBody,
        fontSize: 12,
        color: colors.colorDeepGreen,
    },
    filterTextActive: {
        fontSize: 14,
        color: "#FFF8F8",
    },
    listScroll: {
        flex: 1,
        marginTop: 8,
    },
    listContent: {
        paddingBottom: 24,
    },
});
