import { Image, Pressable, Text, View } from "react-native"
import { styles } from "./style"

export const CardMenuProduct = ({ image, title, description, price, onPress, onAddPress }) => {
    return (
        <Pressable style={styles.cardRow} onPress={onPress}>
            <View style={styles.imageWrap}>
                <Image source={image} style={styles.imgProduct} />
            </View>

            <View style={styles.infoWrap}>
                <Text style={styles.titleProduct}>{title}</Text>
                <Text style={styles.descriptionProduct} numberOfLines={3}>
                    {description}
                </Text>

                <View style={styles.bottomRow}>
                    <Text style={styles.priceProduct}>{price}</Text>

                    <Pressable style={styles.btnAdd} onPress={onAddPress}>
                        <View style={styles.plusHorizontal} />
                        <View style={styles.plusVertical} />
                    </Pressable>
                </View>
            </View>
        </Pressable>
    )
}
