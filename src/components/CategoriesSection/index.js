import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import categoriesSprite from "../../assets/images/categoriesSprite.png"
import { styles } from "./style"

export const CategoriesSection = () => {
    const navigation = useNavigation()

    const handleSelectCategory = (category) => {
        navigation.navigate("products", { initialCategory: category })
    }

    return (
        <View style={styles.containerCategories}>
            <View style={styles.headerRow}>
                <Text style={styles.titleSection}>Categorias</Text>
                <Pressable onPress={() => navigation.navigate("products")}>
                    <Text style={styles.linkSeeMore}>{"Ver mais >"}</Text>
                </Pressable>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <View style={styles.groupRowOne}>
                    <View style={styles.spriteWrapOne}>
                        <Image source={categoriesSprite} style={styles.spriteImgOne} />
                    </View>
                    <View style={styles.touchOverlayOne}>
                        <Pressable
                            style={styles.categoryTouch}
                            onPress={() => handleSelectCategory("Hamburgueres")}
                        >
                            <Text style={styles.categoryLabel}>Hambúrguer</Text>
                        </Pressable>
                        <Pressable
                            style={styles.categoryTouch}
                            onPress={() => handleSelectCategory("Pizzas")}
                        >
                            <Text style={styles.categoryLabel}>Pizza</Text>
                        </Pressable>
                        <Pressable
                            style={styles.categoryTouch}
                            onPress={() => handleSelectCategory("Massas")}
                        >
                            <Text style={styles.categoryLabel}>Massas</Text>
                        </Pressable>
                        <Pressable
                            style={styles.categoryTouch}
                            onPress={() => handleSelectCategory("Todos")}
                        >
                            <Text style={styles.categoryLabel}>Salgados</Text>
                        </Pressable>
                    </View>
                </View>

                <View style={styles.groupRowTwo}>
                    <View style={styles.spriteWrapTwo}>
                        <Image source={categoriesSprite} style={styles.spriteImgTwo} />
                    </View>
                    <View style={styles.touchOverlayTwo}>
                        <Pressable
                            style={styles.categoryTouch}
                            onPress={() => handleSelectCategory("Todos")}
                        >
                            <Text style={styles.categoryLabel}>Bebidas</Text>
                        </Pressable>
                        <Pressable
                            style={styles.categoryTouch}
                            onPress={() => handleSelectCategory("Todos")}
                        >
                            <Text style={styles.categoryLabel}>Saudáveis</Text>
                        </Pressable>
                        <Pressable
                            style={styles.categoryTouch}
                            onPress={() => handleSelectCategory("Todos")}
                        >
                            <Text style={styles.categoryLabel}>Sobremesas</Text>
                        </Pressable>
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}
