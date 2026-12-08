import { Pressable, Text, View } from "react-native"
import { styles } from "./style"

export const QuantitySelector = ({ quantity, onDecrease, onIncrease, size = "large" }) => {
    const isSmall = size === "small"

    return (
        <View style={[styles.containerQuantity, isSmall && styles.containerQuantitySmall]}>
            <Pressable
                style={[styles.btnQty, isSmall && styles.btnQtySmall]}
                onPress={onDecrease}
            >
                <Text style={[styles.txtQtyAction, isSmall && styles.txtQtySmall]}>-</Text>
            </Pressable>

            <Text style={[styles.txtQtyValue, isSmall && styles.txtQtySmall]}>{quantity}</Text>

            <Pressable
                style={[styles.btnQty, isSmall && styles.btnQtySmall]}
                onPress={onIncrease}
            >
                <Text style={[styles.txtQtyAction, isSmall && styles.txtQtySmall]}>+</Text>
            </Pressable>
        </View>
    )
}
