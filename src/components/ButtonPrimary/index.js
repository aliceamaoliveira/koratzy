import { Image, Pressable, Text } from "react-native"
import { styles } from "./style"

export const ButtonPrimary = ({ title, icon, onPress, style }) => {
    return (
        <Pressable style={[styles.btnPrimary, style]} onPress={onPress}>
            {icon && <Image source={icon} style={styles.iconBtn} />}
            <Text style={styles.txtBtnPrimary}>{title}</Text>
        </Pressable>
    )
}
