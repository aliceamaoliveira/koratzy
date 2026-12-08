import { Image, Pressable, Text, View } from "react-native"
import { styles } from "./style"

export const CardHighlight = ({ image, title, price, description, onPress, imageStyle }) => {
    return (
        <Pressable style={styles.cardContainer} onPress={onPress}>
            <View style={styles.imageContainer}>
                <Image source={image} style={[styles.imgProduct, imageStyle]} />
            </View>

            <View style={styles.textContainer}>
                <Text style={styles.titleProduct} numberOfLines={1}>
                    {title}
                </Text>
                <Text style={styles.priceProduct}>{price}</Text>
                <Text style={styles.descriptionProduct} numberOfLines={3}>
                    {description}
                </Text>
            </View>
        </Pressable>
    )
}
