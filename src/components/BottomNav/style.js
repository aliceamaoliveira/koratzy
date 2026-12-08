import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    containerBottomNav: {
        backgroundColor: colors.colorForestGreen,
        height: 65,
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        paddingHorizontal: 10,
    },
    navItem: {
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        minWidth: 56,
    },
    iconWrapHome: {
        width: 37,
        height: 34,
        overflow: "hidden",
    },
    imgHome: {
        position: "absolute",
        width: "127.27%",
        height: "140%",
        left: "-15.15%",
        top: "-20%",
    },
    iconWrapMenu: {
        width: 47,
        height: 31,
        overflow: "hidden",
        justifyContent: "flex-end",
    },
    imgMenu: {
        width: "100%",
        height: "100%",
        resizeMode: "contain",
    },
    iconWrapFavorites: {
        width: 45,
        height: 34,
        overflow: "hidden",
    },
    imgFavorites: {
        position: "absolute",
        width: "243.26%",
        height: "162.38%",
        left: "-74.72%",
        top: "-34.67%",
    },
    iconWrapCoupons: {
        width: 37,
        height: 31,
        overflow: "hidden",
    },
    imgCoupons: {
        position: "absolute",
        width: "355.56%",
        height: "241.86%",
        left: "-129.7%",
        top: "-69.77%",
    },
    iconWrapProfile: {
        width: 34,
        height: 34,
        overflow: "hidden",
    },
    imgProfile: {
        position: "absolute",
        width: "325.78%",
        height: "184.13%",
        left: "-125.57%",
        top: "-40.87%",
    },
    navLabel: {
        fontSize: 12,
        color: colors.colorOffWhite,
        marginTop: 1,
    },
});
