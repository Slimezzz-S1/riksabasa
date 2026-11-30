import { useLocalSearchParams } from "expo-router"
import Screen from "@/components/ui/screen"
import { ThemedText } from "@/components/themed-text"
import { materialsData, names } from "@/constants/data"
import type { Category, DetailedMaterialOptionsData } from "@/constants/types"
import Select from "@/components/ui/select"

export default function DetailedMaterialScreen() {
    const { category } = useLocalSearchParams<{
        category : Category
    }>()

    const materials = Object.values(materialsData[category]).map((material) => material).flat()

    const materialOptions : DetailedMaterialOptionsData = materials.map((material, index) => {
        return {
            title : material.title,
            description : material.description,
            url : {
                pathname : "/detailedMaterial",
                params : {
                    category,
                    index
                }
            },
        }
    })

    return (
        <Screen title={names[category]}>
            {materials.length === 0 ? (
                <ThemedText>No materials yet.</ThemedText>
            ) : (
                <Select options={materialOptions} text="Pilih materi" />
            )}
        </Screen>
    )
}