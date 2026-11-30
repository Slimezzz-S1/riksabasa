import HeroBanner from "@/components/ui/hero-banner"
import Screen from "@/components/ui/screen"
import Select, { OptionProps } from "@/components/ui/select"
import { names } from "@/constants/data"
import { Category } from "@/constants/types"
import { useLocalSearchParams } from "expo-router"

export default function DifficultyScreen() {
    const { category } = useLocalSearchParams<{
        category: Category
    }>()

    const options: OptionProps[] = [
        {
            title: "Mudah",
            description: "Materi dasar untuk pemula",
            url: {
            pathname: "/(quiz)/material",
            params: {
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
            description: "Latihan lebih banyak dengan soal variatif",
            url: {
                pathname: "/(quiz)/material",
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
                pathname: "/(quiz)/material",
                params: {
                    category,
                    difficulty: "hard"
                }
            },
            imageUrl : require("@/assets/difficulties/level-4.jpeg")
        },
        {
            title: "Sangat Sulit",
            description: "Soal yang lebih menantang",
            url: {
                pathname: "/(quiz)/material",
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
            <HeroBanner text={`${names[category]}\nPilih level yang kamu ingin pelajari`} />

            <Select text="Pilih level" options={options} />
        </Screen>
    )
}