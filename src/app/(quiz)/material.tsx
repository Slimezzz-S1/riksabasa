import RouteButton from "@/components/ui/route-button"
import Screen from "@/components/ui/screen"
import { questionsData } from "@/constants/data"
import { Category, Difficulty } from "@/constants/types"
import { useLocalSearchParams } from "expo-router"
import { Text, View } from "react-native"

export default function MaterialScreen() {
    const { category, difficulty } = useLocalSearchParams<{
        category: Category
        difficulty: Difficulty
    }>()

    const material = questionsData[category][difficulty].material

    return (
        <Screen>
            <Text>
                ini adalah halaman material
            </Text>

            <View>
                {material.map((content, index) => (
                    <Text key={index} >
                        {content.text}
                    </Text>
                ))}
            </View>

            <RouteButton    
                text="Mulai"
                to={{
                    pathname : "/(quiz)/quiz",
                    params : {
                        category,
                        difficulty
                    }
                }}
            />

            <RouteButton
                text="Balik lagi"
                goBack={true}
            />
        </Screen>
    )
}