import { Image, Pressable, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import bannerBurger from "../../assets/images/bannerBurger.png"
import bannerPizza from "../../assets/images/bannerPizza.png"
import arrowPromoIcon from "../../assets/images/arrowPromoIcon.png"
import { styles } from "./style"

export const PromoBanner = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.containerBanner}>
            <View style={styles.pizzaWrap}>
                <Image source={bannerPizza} style={styles.imgPizza} />
            </View>

            <View style={styles.burgerWrap}>
                <Image source={bannerBurger} style={styles.imgBurger} />
            </View>

            <View style={styles.leftContent}>
                <Text style={styles.titleBanner}>{"Sabor\nem cada\nmomento"}</Text>
                <Text style={styles.subtitleBanner}>
                    Peça agora e aproveiete nossas promoções
                </Text>

                <Pressable
                    style={styles.btnPromo}
                    onPress={() => navigation.navigate("products")}
                >
                    <Text style={styles.txtBtnPromo}>Ver Promoções</Text>
                    <Image source={arrowPromoIcon} style={styles.iconArrow} />
                </Pressable>
            </View>
        </View>
    )
}
