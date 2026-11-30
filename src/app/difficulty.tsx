import { ThemedView } from "@/components/themed-view"
import HeroBanner from "@/components/ui/hero-banner"
import Screen from "@/components/ui/screen"
import Select, { OptionProps } from "@/components/ui/select"
import { useLocalSearchParams } from "expo-router"
import { StyleSheet} from "react-native"

export default function DifficultyScreen() {
    const { category, title } = useLocalSearchParams<{ category: string, title : string }>()

    const options: OptionProps[] = [
        {
            title: "Mudah",
            description: "materi dasar untuk pemula",
            url: {
            pathname: "/(quiz)/material", params: {
                category,
                difficulty: "easy"
            }
        },
        imageUrl : require("@/assets/difficulties/level-1.jpeg"),
        },
        {
            title: "Menengah",
            description: "Soal soal menengah untuk pemanasan",
            url: {
                pathname: "/(quiz)/material",
                params: {
                    category,
                    difficulty: "intermediate"
                }
            },
            imageUrl : require("@/assets/difficulties/level-2.jpeg")
        },
        {
            title: "Sedang",
            description: "latihan lebih banyak dengan soal variatif",
            url: {
                pathname: "/quiz",
                params: {
                    category,
                    difficulty: "medium"
                }
            },
            imageUrl : require("@/assets/difficulties/level-3.jpeg")
        },
        {
            title: "Sulit",
            description: "Tingkat kesulitan yang cukup menantang",
            url: {
                pathname: "/quiz",
                params: {
                    category,
                    difficulty: "hard"
                }
            },
            imageUrl : require("@/assets/difficulties/level-4.jpeg")
        },
        {
            title: "Sangat Sulit",
            description: "Uji kemampuan dengan soal lebih menantang",
            url: {
                pathname: "/quiz",
                params: {
                    category,
                    difficulty: "hard"
                }
            },
            imageUrl : require("@/assets/difficulties/level-5.jpeg")
        },
    ]

    return (
        <Screen>
            <HeroBanner text={`${title}\nPilih level yang kamu ingin pelajari`} />

            <Select text="pilih level" options={options} />
        </Screen>
    )
}