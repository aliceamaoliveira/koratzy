import { useState } from "react"
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { StatusBar } from "expo-status-bar"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation, useRoute } from "@react-navigation/native"
import searchIcon from "../../assets/images/searchIcon.png"
import xBurguer from "../../assets/images/xBurguer.png"
import pizzaMargherita from "../../assets/images/pizzaMargherita.png"
import macarraoMolhoBranco from "../../assets/images/macarraoMolhoBranco.png"
import porcaoChurrasco from "../../assets/images/porcaoChurrasco.png"
import lasanhaBolonhesa from "../../assets/images/lasanhaBolonhesa.png"
import escondidinhoCarne from "../../assets/images/escondidinhoCarne.png"
import { CardMenuProduct } from "../../components/CardMenuProduct"
import { styles } from "./style"

const CATEGORIES = ["Todos", "Hamburgueres", "Pizzas", "Massas", "Carne"]

const MENU_ITEMS = [
    {
        id: "menu-1",
        category: "Hamburgueres",
        title: "X-burguer",
        price: 27.9,
        priceFormatted: "R$ 27,90",
        description: "Pão macio e fresquinho, hambúrguer artesanal de 150g, acompanhado de fatias crocantes de bacon...",
        fullDescription: "Pão macio e fresquinho, hambúrguer artesanal de 150g, acompanhado de fatias crocantes de bacon e queijo derretido.",
        image: xBurguer,
    },
    {
        id: "menu-2",
        category: "Pizzas",
        title: "Pizza Margherita",
        price: 31.9,
        priceFormatted: "R$ 31,90",
        description: "Uma deliciosa combinação de molho de tomate artesanal, mussarela derretida, tomates frescos e folhas de....",
        fullDescription: "Uma deliciosa combinação de molho de tomate artesanal, mussarela derretida, tomates frescos e folhas de manjericão.",
        image: pizzaMargherita,
    },
    {
        id: "menu-3",
        category: "Massas",
        title: "Macarrão ao Molho Branco",
        price: 27.5,
        priceFormatted: "R$ 27,50",
        description: "Uma deliciosa massa, finalizado com queijo parmesão ralado, proporcionando uma combinação irresistível de...",
        fullDescription: "Uma deliciosa massa, finalizado com queijo parmesão ralado, proporcionando uma combinação irresistível de cremosidade e sabor.",
        image: macarraoMolhoBranco,
    },
    {
        id: "menu-4",
        category: "Carne",
        title: "Porção de Churrasco",
        price: 62.3,
        priceFormatted: "R$ 62,30",
        description: "Uma deliciosa porção de carne preparada no ponto ideal, macia por dentro e douradinha por fora...",
        fullDescription: "Carne suculenta, macia e preparada no ponto ideal, com uma crosta dourada por fora e muito sabor por dentro. Uma combinação irresistível para quem aprecia uma carne saborosa e cheia de suculência!",
        image: porcaoChurrasco,
    },
    {
        id: "menu-5",
        category: "Massas",
        title: "Lasanha à Bolonhesa",
        price: 25.3,
        priceFormatted: "R$ 25,30",
        description: "Lasanha com um delicioso molho bolonhesa feito com carne moída e,  queijo derretido e...",
        fullDescription: "Lasanha com um delicioso molho bolonhesa feito com carne moída selecionada, queijo derretido e massa artesanal.",
        image: lasanhaBolonhesa,
    },
    {
        id: "menu-6",
        category: "Carne",
        title: "Escondidinho de Carne",
        price: 29.9,
        priceFormatted: "R$ 29,90",
        description: "Uma deliciosa combinação de purê de batatas cremoso com um recheio generoso de carne...",
        fullDescription: "Uma deliciosa combinação de purê de batatas cremoso com um recheio generoso de carne desfiada temperada e queijo gratinado.",
        image: escondidinhoCarne,
    },
]

export const ProductsScreen = ({ onAddToCart }) => {
    const navigation = useNavigation()
    const route = useRoute()
    const initialCategory = route.params?.initialCategory || "Todos"
    const initialSearch = route.params?.initialSearch || ""

    const [selectedCategory, setSelectedCategory] = useState(initialCategory)
    const [searchOpen, setSearchOpen] = useState(Boolean(initialSearch))
    const [searchQuery, setSearchQuery] = useState(initialSearch)

    const filteredItems = MENU_ITEMS.filter((item) => {
        const matchesCategory =
            selectedCategory === "Todos" || item.category === selectedCategory
        const matchesSearch =
            !searchQuery.trim() ||
            item.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.trim().toLowerCase())
        return matchesCategory && matchesSearch
    })

    const handleQuickAdd = (item) => {
        if (onAddToCart) {
            onAddToCart(item, 1)
        }
        navigation.navigate("cart")
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
            <StatusBar style="dark" />

            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
                        <View style={styles.arrowChevron} />
                        <View style={styles.arrowStem} />
                    </Pressable>
                    <Text style={styles.headerTitle}>Cardápio</Text>
                </View>

                <Pressable onPress={() => setSearchOpen((prev) => !prev)}>
                    <Image source={searchIcon} style={styles.searchIcon} />
                </Pressable>
            </View>

            {searchOpen && (
                <View style={styles.searchBar}>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Buscar no cardápio..."
                        placeholderTextColor="#969696"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            )}

            <View style={styles.filterContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterScroll}
                >
                    {CATEGORIES.map((category) => {
                        const isActive = selectedCategory === category
                        return (
                            <Pressable
                                key={category}
                                style={[
                                    styles.filterPill,
                                    isActive && styles.filterPillActive,
                                ]}
                                onPress={() => setSelectedCategory(category)}
                            >
                                <Text
                                    style={[
                                        styles.filterText,
                                        isActive && styles.filterTextActive,
                                    ]}
                                >
                                    {category}
                                </Text>
                            </Pressable>
                        )
                    })}
                </ScrollView>
            </View>

            <ScrollView
                style={styles.listScroll}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            >
                {filteredItems.map((item) => (
                    <CardMenuProduct
                        key={item.id}
                        image={item.image}
                        title={item.title}
                        description={item.description}
                        price={item.priceFormatted}
                        onPress={() => navigation.navigate("details", { product: item })}
                        onAddPress={() => handleQuickAdd(item)}
                    />
                ))}
            </ScrollView>
        </SafeAreaView>
    )
}
