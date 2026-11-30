import Material from "@/components/ui/material"
import QuizHero from "@/components/ui/quiz-hero"
import RouteButton from "@/components/ui/route-button"
import Screen from "@/components/ui/screen"
import { materialsData, names, questionsData } from "@/constants/data"
import { Category, Difficulty } from "@/constants/types"
import { useLocalSearchParams } from "expo-router"
import { Text, View } from "react-native"

export default function MaterialScreen() {
    const { category, difficulty } = useLocalSearchParams<{
        category: Category
        difficulty: Difficulty
    }>()

    const materials = materialsData[category][difficulty]

    return (
        <Screen title="Materi">
            <QuizHero text={names[category] + " - " + names[difficulty]} />

            {materials.map((material, index) => (
                <Material key={index} title={material.title} contents={material.contents} />
            ))}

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