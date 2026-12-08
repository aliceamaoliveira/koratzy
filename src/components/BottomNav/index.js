import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import navHome from "../../assets/images/navHome.png"
import navMenu from "../../assets/images/navMenu.png"
import navFavorites from "../../assets/images/navFavorites.png"
import navCoupons from "../../assets/images/navCoupons.png"
import navProfile from "../../assets/images/navProfile.png"
import { styles } from "./style"

export const BottomNav = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.containerBottomNav}>
            <Pressable style={styles.navItem} onPress={() => navigation.navigate("home")}>
                <View style={styles.iconWrapHome}>
                    <Image source={navHome} style={styles.imgHome} />
                </View>
                <Text style={styles.navLabel}>Início</Text>
            </Pressable>

            <Pressable style={styles.navItem} onPress={() => navigation.navigate("products")}>
                <View style={styles.iconWrapMenu}>
                    <Image source={navMenu} style={styles.imgMenu} />
                </View>
                <Text style={styles.navLabel}>Cardápio</Text>
            </Pressable>

            <Pressable style={styles.navItem} onPress={() => navigation.navigate("details")}>
                <View style={styles.iconWrapFavorites}>
                    <Image source={navFavorites} style={styles.imgFavorites} />
                </View>
                <Text style={styles.navLabel}>Favoritos</Text>
            </Pressable>

            <Pressable style={styles.navItem} onPress={() => navigation.navigate("products")}>
                <View style={styles.iconWrapCoupons}>
                    <Image source={navCoupons} style={styles.imgCoupons} />
                </View>
                <Text style={styles.navLabel}>Cupons</Text>
            </Pressable>

            <Pressable style={styles.navItem} onPress={() => navigation.navigate("start")}>
                <View style={styles.iconWrapProfile}>
                    <Image source={navProfile} style={styles.imgProfile} />
                </View>
                <Text style={styles.navLabel}>Perfil</Text>
            </Pressable>
        </View>
    )
}
