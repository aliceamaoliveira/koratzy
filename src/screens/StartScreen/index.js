import { useState } from "react"
import { Image, Pressable, Text, TextInput, View } from "react-native"
import { StatusBar } from "expo-status-bar"
import { useNavigation } from "@react-navigation/native"
import logoLight from "../../assets/images/logoLight.png"
import userIcon from "../../assets/images/userIcon.png"
import lockIcon from "../../assets/images/lockIcon.png"
import appleIcon from "../../assets/images/appleIcon.png"
import instagramIcon from "../../assets/images/instagramIcon.png"
import googleIcon from "../../assets/images/googleIcon.png"
import accessibilityIcon from "../../assets/images/accessibilityIcon.png"
import { styles } from "./style"

export const StartScreen = () => {
    const navigation = useNavigation()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    return (
        <View style={styles.containerStartScreen}>
            <StatusBar style="light" />

            <Pressable style={styles.accessibilityBtn}>
                <Image source={accessibilityIcon} style={styles.accessibilityIcon} />
            </Pressable>

            <Image source={logoLight} style={styles.logoStart} />

            <View style={styles.formContainer}>
                <View style={styles.inputBox}>
                    <Image source={userIcon} style={styles.inputIconUser} />
                    <TextInput
                        style={styles.inputField}
                        placeholder="Usuário ou E-mail"
                        placeholderTextColor="#FFFFFF"
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                    />
                </View>

                <View style={styles.inputBox}>
                    <Image source={lockIcon} style={styles.inputIconLock} />
                    <TextInput
                        style={styles.inputField}
                        placeholder="Senha"
                        placeholderTextColor="#FFFFFF"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                </View>

                <Pressable style={styles.forgotBtn}>
                    <Text style={styles.txtSmall}>Esqueceu a senha?</Text>
                </Pressable>
            </View>

            <Pressable
                style={styles.btnLogin}
                onPress={() => navigation.navigate("home")}
            >
                <Text style={styles.txtBtnLogin}>Login</Text>
            </Pressable>

            <View style={styles.signupRow}>
                <Text style={styles.txtSmall}>Não tem uma conta?</Text>
                <Pressable onPress={() => navigation.navigate("home")}>
                    <Text style={styles.txtSmall}>Cadastre-se</Text>
                </Pressable>
            </View>

            <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.txtSmall}>Ou</Text>
                <View style={styles.dividerLine} />
            </View>

            <Text style={styles.txtSocialTitle}>Entre com sua Rede Social</Text>

            <View style={styles.socialRow}>
                <Pressable style={styles.socialBtn} onPress={() => navigation.navigate("home")}>
                    <Image source={appleIcon} style={styles.appleIcon} />
                </Pressable>
                <Pressable style={styles.socialBtn} onPress={() => navigation.navigate("home")}>
                    <Image source={instagramIcon} style={styles.instagramIcon} />
                </Pressable>
                <Pressable style={styles.socialBtn} onPress={() => navigation.navigate("home")}>
                    <Image source={googleIcon} style={styles.googleIcon} />
                </Pressable>
            </View>
        </View>
    )
}
