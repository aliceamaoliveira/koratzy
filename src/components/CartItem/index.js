import { Image, Pressable, Text, View } from "react-native"
import { QuantitySelector } from "../QuantitySelector"
import { styles } from "./style"

export const CartItem = ({ image, title, price, quantity, onDecrease, onIncrease, onRemove }) => {
    return (
        <View style={styles.wrapper}>
            <View style={styles.containerItem}>
                <View style={styles.imageWrap}>
                    <Image source={image} style={styles.imgProduct} />
                </View>

                <View style={styles.infoWrap}>
                    <Text style={styles.titleProduct}>{title}</Text>
                    <Text style={styles.priceProduct}>{price}</Text>

                    <View style={styles.controlsRow}>
                        <QuantitySelector
                            size="small"
                            quantity={quantity}
                            onDecrease={onDecrease}
                            onIncrease={onIncrease}
                        />
                    </View>
                </View>

                <Pressable style={styles.btnTrash} onPress={onRemove}>
                    <View style={styles.trashHandle} />
                    <View style={styles.trashLid} />
                    <View style={styles.trashBody}>
                        <View style={styles.trashLine} />
                        <View style={styles.trashLine} />
                    </View>
                </Pressable>
            </View>

            <View style={styles.divider} />
        </View>
    )
}
