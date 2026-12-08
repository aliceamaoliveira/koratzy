import { useState } from "react"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { StartScreen } from "../screens/StartScreen"
import { HomeScreen } from "../screens/HomeScreen"
import { ProductsScreen } from "../screens/ProductsScreen"
import { DetailsProduct } from "../screens/DetailsProduct"
import { CartScreen } from "../screens/CartScreen"
import macarraoImg from "../assets/images/macarraoMolhoBranco.png"
import guaranaImg from "../assets/images/guaranaJesus.png"

const Stack = createNativeStackNavigator()

const initialCart = [
    {
        id: "cart-1",
        title: "Macarrão ao Molho Branco",
        price: 27.5,
        quantity: 1,
        image: macarraoImg,
    },
    {
        id: "cart-2",
        title: "Macarrão ao Molho Branco",
        price: 6.5,
        quantity: 1,
        image: guaranaImg,
    },
]

export const AppRouter = () => {
    const [cartItems, setCartItems] = useState(initialCart)

    const addToCart = (product, quantity = 1) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id)
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            }
            return [
                ...prev,
                {
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    quantity,
                    image: product.image,
                },
            ]
        })
    }

    const updateQuantity = (id, delta) => {
        setCartItems((prev) =>
            prev
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + delta }
                        : item
                )
                .filter((item) => item.quantity > 0)
        )
    }

    const removeFromCart = (id) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id))
    }

    const clearCart = () => {
        setCartItems([])
    }

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="start" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="start" component={StartScreen} />
                <Stack.Screen name="home" component={HomeScreen} />
                <Stack.Screen name="products">
                    {(props) => <ProductsScreen {...props} onAddToCart={addToCart} />}
                </Stack.Screen>
                <Stack.Screen name="details">
                    {(props) => <DetailsProduct {...props} onAddToCart={addToCart} />}
                </Stack.Screen>
                <Stack.Screen name="cart">
                    {(props) => (
                        <CartScreen
                            {...props}
                            cartItems={cartItems}
                            onUpdateQuantity={updateQuantity}
                            onRemoveItem={removeFromCart}
                            onClearCart={clearCart}
                        />
                    )}
                </Stack.Screen>
            </Stack.Navigator>
        </NavigationContainer>
    )
}
