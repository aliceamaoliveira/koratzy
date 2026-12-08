import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.colorCream,
    },
    header: {
        paddingHorizontal: 22,
        paddingTop: 10,
        paddingBottom: 14,
    },
    clearBtn: {
        alignSelf: "flex-end",
        marginBottom: 4,
    },
    clearText: {
        fontFamily: fonts.fontTitle,
        fontSize: 14,
        color: colors.colorPrimaryGreen,
    },
    headerTitle: {
        fontFamily: fonts.fontTitle,
        fontSize: 24,
        color: colors.colorPrimaryGreen,
    },
    itemsScroll: {
        flex: 1,
    },
    itemsContent: {
        paddingBottom: 16,
    },
    emptyText: {
        fontFamily: fonts.fontBody,
        fontSize: 15,
        color: colors.colorPrimaryGreen,
        textAlign: "center",
        marginTop: 48,
    },
    summarySection: {
        backgroundColor: colors.colorCream,
    },
    summaryDivider: {
        height: 1,
        backgroundColor: colors.colorDivider,
        shadowColor: colors.colorBlack,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 3,
        elevation: 2,
    },
    summaryContent: {
        paddingHorizontal: 24,
        paddingTop: 18,
        paddingBottom: 24,
    },
    summaryTitle: {
        fontFamily: fonts.fontTitle,
        fontSize: 20,
        color: colors.colorPrimaryGreen,
        marginBottom: 24,
    },
    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },
    summaryLabel: {
        fontFamily: fonts.fontBody,
        fontSize: 13,
        color: colors.colorBlack,
    },
    summaryValue: {
        fontFamily: fonts.fontBody,
        fontSize: 13,
        color: colors.colorBlack,
    },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 8,
    },
    totalLabel: {
        fontFamily: fonts.fontTitle,
        fontSize: 20,
        color: colors.colorPrimaryGreen,
    },
    totalValue: {
        fontFamily: fonts.fontTitle,
        fontSize: 20,
        color: colors.colorPrimaryGreen,
    },
    btnContinueWrap: {
        marginTop: 34,
    },
});
