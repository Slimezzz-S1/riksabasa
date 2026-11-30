import { ThemedText } from "@/components/themed-text";
import Material from "@/components/ui/material";
import Screen from "@/components/ui/screen";
import { materialsData } from "@/constants/data";
import { Category } from "@/constants/types";
import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";

export default function DetailedMaterialScreen() {
    const { category, index } = useLocalSearchParams<{
        index : string
        category : Category
    }>()

    const material = Object.values(materialsData[category]).map((material) => material).flat()[Number(index)]

    console.log(material)

    return (
        <Screen title={material.title}>
            <Material title={material.title} contents={material.contents} />
        </Screen>
    )
}