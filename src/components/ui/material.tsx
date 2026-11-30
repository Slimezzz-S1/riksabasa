import { StyleSheet, View } from "react-native"
import { ThemedView } from "@/components/themed-view"
import { ThemedText } from "@/components/themed-text"
import { Content } from "@/constants/types"
import ContentBlock from "./content"

export interface MaterialProps {
    title : string
    description : string
    contents : Content[]
}

export default function Material({ title, contents } : Omit<MaterialProps, "description">) {
    return (
        <ThemedView style={styles.item}>
            <ThemedText style={styles.itemTitle}>
                {title}
            </ThemedText>

            <View style={styles.contents}>
                {contents.map((content, index) => (
                    <ContentBlock key={index} content={content} />
                ))}
            </View>
        </ThemedView>
    )
}
const styles = StyleSheet.create({
    item : {
        width : "100%",
        alignSelf : "stretch",
        borderWidth : 2,
        borderColor : "#8884",
        borderRadius : 8,
        padding : 16,
        gap : 12,
    },
    itemTitle : {
        fontSize : 20,
        lineHeight : 28,
        fontWeight : "bold",
    },
    contents : {
        width : "100%",
        gap : 12,
    },
})