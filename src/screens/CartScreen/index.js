import { Pressable, ScrollView, Text, View } from "react-native"
import { StatusBar } from "expo-status-bar"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import cartWhiteIcon from "../../assets/images/cartWhiteIcon.png"
import { CartItem } from "../../components/CartItem"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { BottomNav } from "../../components/BottomNav"
import { styles } from "./style"

const DELIVERY_FEE = 4.5

const formatCurrency = (value) =>
    `R$ ${value.toFixed(2).replace(".", ",")}`

export const CartScreen = ({
    cartItems = [],
    onUpdateQuantity,
    onRemoveItem,
    onClearCart,
}) => {
    const navigation = useNavigation()

    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    )
    const deliveryFee = cartItems.length > 0 ? DELIVERY_FEE : 0
    const total = subtotal + deliveryFee

    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
            <StatusBar style="dark" />

            <View style={styles.header}>
                <Pressable style={styles.clearBtn} onPress={onClearCart}>
                    <Text style={styles.clearText}>Limpar</Text>
                </Pressable>

                <Text style={styles.headerTitle}>Meu Carrinho</Text>
            </View>

            <ScrollView
                style={styles.itemsScroll}
                contentContainerStyle={styles.itemsContent}
                showsVerticalScrollIndicator={false}
            >
                {cartItems.length === 0 ? (
                    <Text style={styles.emptyText}>Seu carrinho está vazio.</Text>
                ) : (
                    cartItems.map((item) => (
                        <CartItem
                            key={item.id}
                            image={item.image}
                            title={item.title}
                            price={formatCurrency(item.price)}
                            quantity={item.quantity}
                            onDecrease={() => onUpdateQuantity && onUpdateQuantity(item.id, -1)}
                            onIncrease={() => onUpdateQuantity && onUpdateQuantity(item.id, 1)}
                            onRemove={() => onRemoveItem && onRemoveItem(item.id)}
                        />
                    ))
                )}
            </ScrollView>

            <View style={styles.summarySection}>
                <View style={styles.summaryDivider} />

                <View style={styles.summaryContent}>
                    <Text style={styles.summaryTitle}>Resumo do Pedido</Text>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Subtotal</Text>
                        <Text style={styles.summaryValue}>{formatCurrency(subtotal)}</Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Taxa de Entrega</Text>
                        <Text style={styles.summaryValue}>{formatCurrency(deliveryFee)}</Text>
                    </View>

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
                    </View>

                    <View style={styles.btnContinueWrap}>
                        <ButtonPrimary
                            title="Continuar"
                            icon={cartWhiteIcon}
                            onPress={() => navigation.navigate("home")}
                        />
                    </View>
                </View>
            </View>

            <BottomNav />
        </SafeAreaView>
    )
}
