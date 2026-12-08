import { useState } from "react"
import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { StatusBar } from "expo-status-bar"
import { useNavigation, useRoute } from "@react-navigation/native"
import porcaoChurrasco from "../../assets/images/porcaoChurrasco.png"
import starIcon from "../../assets/images/starIcon.png"
import cartWhiteIcon from "../../assets/images/cartWhiteIcon.png"
import navFavorites from "../../assets/images/navFavorites.png"
import { QuantitySelector } from "../../components/QuantitySelector"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { styles } from "./style"

const DEFAULT_PRODUCT = {
    id: "menu-4",
    title: "Porção de Churrasco",
    price: 62.3,
    priceFormatted: "R$ 62,30",
    fullDescription:
        "Carne suculenta, macia e preparada no ponto ideal, com uma crosta dourada por fora e muito sabor por dentro. Uma combinação irresistível para quem aprecia uma carne saborosa e cheia de suculência!",
    image: porcaoChurrasco,
}

const EXTRAS = [
    { id: "batata", label: "Batata extra (+R$ 4, 00)", price: 4 },
    { id: "arroz", label: "Arroz (+5, 00)", price: 5 },
    { id: "farofa", label: "Farofa (+3, 00)", price: 3 },
    { id: "feijao", label: "Feijão (+4, 00)", price: 4 },
]

const formatCurrency = (value) =>
    `R$ ${value.toFixed(2).replace(".", ",")}`

export const DetailsProduct = ({ onAddToCart }) => {
    const navigation = useNavigation()
    const route = useRoute()
    const product = route.params?.product || DEFAULT_PRODUCT

    const [quantity, setQuantity] = useState(1)
    const [selectedExtras, setSelectedExtras] = useState([])
    const [isFavorite, setIsFavorite] = useState(false)

    const toggleExtra = (id) => {
        setSelectedExtras((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        )
    }

    const extrasTotal = EXTRAS.reduce(
        (sum, extra) => (selectedExtras.includes(extra.id) ? sum + extra.price : sum),
        0
    )

    const unitPrice = product.price + extrasTotal

    const handleAddToCart = () => {
        if (onAddToCart) {
            onAddToCart(
                {
                    ...product,
                    id: `${product.id}-${selectedExtras.sort().join("-") || "base"}`,
                    price: unitPrice,
                },
                quantity
            )
        }
        navigation.navigate("cart")
    }

    return (
        <View style={styles.containerDetailsProduct}>
            <StatusBar style="light" />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.heroContainer}>
                    <Image source={product.image} style={styles.heroImage} />

                    <Pressable
                        style={styles.backCircleBtn}
                        onPress={() => navigation.goBack()}
                    >
                        <View style={styles.arrowChevron} />
                        <View style={styles.arrowStem} />
                    </Pressable>

                    <Pressable
                        style={[
                            styles.favoriteCircleBtn,
                            isFavorite && styles.favoriteCircleBtnActive,
                        ]}
                        onPress={() => setIsFavorite((prev) => !prev)}
                    >
                        <View style={styles.favIconWrap}>
                            <Image source={navFavorites} style={styles.favIcon} />
                        </View>
                    </Pressable>
                </View>

                <View style={styles.detailsBody}>
                    <Text style={styles.textTitle}>{product.title}</Text>

                    <Text style={styles.textDescription}>
                        {product.fullDescription || product.description}
                    </Text>

                    <Text style={styles.textPrice}>{formatCurrency(unitPrice)}</Text>

                    <View style={styles.ratingRow}>
                        <Image source={starIcon} style={styles.starIcon} />
                        <Text style={styles.ratingValue}>4,9</Text>
                        <Text style={styles.ratingCount}>(10k de avaliações)</Text>
                    </View>

                    <View style={styles.qtyWrap}>
                        <QuantitySelector
                            size="large"
                            quantity={quantity}
                            onDecrease={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
                            onIncrease={() => setQuantity((q) => q + 1)}
                        />
                    </View>

                    <View style={styles.extrasSection}>
                        <Text style={styles.extrasTitle}>Escolha os adicionais</Text>

                        {EXTRAS.map((extra) => {
                            const checked = selectedExtras.includes(extra.id)
                            return (
                                <Pressable
                                    key={extra.id}
                                    style={styles.extraRow}
                                    onPress={() => toggleExtra(extra.id)}
                                >
                                    <View
                                        style={[
                                            styles.checkbox,
                                            checked && styles.checkboxChecked,
                                        ]}
                                    >
                                        {checked && <View style={styles.checkboxInner} />}
                                    </View>
                                    <Text style={styles.extraLabel}>{extra.label}</Text>
                                </Pressable>
                            )
                        })}
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footerAction}>
                <ButtonPrimary
                    title="Adicionar ao carrinho"
                    icon={cartWhiteIcon}
                    onPress={handleAddToCart}
                />
            </View>
        </View>
    )
}
