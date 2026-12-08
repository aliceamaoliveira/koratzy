import { ScrollView, Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { CardHighlight } from "../CardHighlight"
import pizzaBroto from "../../assets/images/pizzaBroto.png"
import nhoqueBolonhesa from "../../assets/images/nhoqueBolonhesa.png"
import hamburguerArtesanal from "../../assets/images/hamburguerArtesanal.png"
import { styles } from "./style"

const HIGHLIGHTS = [
    {
        id: "highlight-1",
        title: "Pizza Broto",
        price: 28.9,
        priceFormatted: "R$28,90",
        description: "Pizza preparada com massa macia e saborosa, molho especial de tomate e....",
        fullDescription: "Pizza preparada com massa macia e saborosa, molho especial de tomate artesanal, mussarela derretida e ingredientes selecionados.",
        image: pizzaBroto,
    },
    {
        id: "highlight-2",
        title: "Nhoque Bolonhesa",
        price: 27.9,
        priceFormatted: "R$27,90",
        description: "Nhoque preparado com massa macia e delicada, acompanhado de um.......",
        fullDescription: "Nhoque preparado com massa macia e delicada, acompanhado de um saboroso molho bolonhesa artesanal e queijo parmesão.",
        image: nhoqueBolonhesa,
    },
    {
        id: "highlight-3",
        title: "Hamburguer artesanal",
        price: 24.9,
        priceFormatted: "R$24,90",
        description: "Hambúrguer artesanal de 150g, preparado com carne bovina selecionada.....",
        fullDescription: "Hambúrguer artesanal de 150g, preparado com carne bovina selecionada, queijo cheddar derretido e pão brioche selado na manteiga.",
        image: hamburguerArtesanal,
    },
]

export const OurHighlights = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.container}>
            <Text style={styles.textOurHighlights}>Destaques</Text>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.containerProducts}
            >
                {HIGHLIGHTS.map((item) => (
                    <CardHighlight
                        key={item.id}
                        image={item.image}
                        title={item.title}
                        price={item.priceFormatted}
                        description={item.description}
                        onPress={() => navigation.navigate("details", { product: item })}
                    />
                ))}
            </ScrollView>
        </View>
    )
}
