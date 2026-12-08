import { useState } from "react"
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { StatusBar } from "expo-status-bar"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import logoGreen from "../../assets/images/logoGreen.png"
import cartIcon from "../../assets/images/cartIcon.png"
import locationIcon from "../../assets/images/locationIcon.png"
import searchIcon from "../../assets/images/searchIcon.png"
import filterIcon from "../../assets/images/filterIcon.png"
import { PromoBanner } from "../../components/PromoBanner"
import { CategoriesSection } from "../../components/CategoriesSection"
import { OurHighlights } from "../../components/OurHighlights"
import { BottomNav } from "../../components/BottomNav"
import { styles } from "./style"

export const HomeScreen = () => {
    const navigation = useNavigation()
    const [searchText, setSearchText] = useState("")

    const handleSearchSubmit = () => {
        navigation.navigate("products", { initialSearch: searchText })
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
            <StatusBar style="dark" />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.containerHomeScreen}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.topHeader}>
                    <View style={styles.logoWrap}>
                        <Image source={logoGreen} style={styles.logoHome} />
                    </View>

                    <Pressable
                        style={styles.cartBadge}
                        onPress={() => navigation.navigate("cart")}
                    >
                        <Image source={cartIcon} style={styles.cartIcon} />
                    </Pressable>
                </View>

                <View style={styles.locationRow}>
                    <Image source={locationIcon} style={styles.locationIcon} />
                    <Text style={styles.locationText}>Jardim Europa - SP</Text>
                </View>

                <View style={styles.searchContainer}>
                    <Image source={searchIcon} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="O que você está procurando?"
                        placeholderTextColor="#969696"
                        value={searchText}
                        onChangeText={setSearchText}
                        onSubmitEditing={handleSearchSubmit}
                        returnKeyType="search"
                    />
                    <Pressable onPress={() => navigation.navigate("products")}>
                        <Image source={filterIcon} style={styles.filterIcon} />
                    </Pressable>
                </View>

                <View style={styles.bannerWrap}>
                    <PromoBanner />
                </View>

                <View style={styles.sectionWrap}>
                    <CategoriesSection />
                </View>

                <View style={styles.sectionWrap}>
                    <OurHighlights />
                </View>
            </ScrollView>

            <BottomNav />
        </SafeAreaView>
    )
}
