// components/tab-screen.tsx
import { ReactNode } from "react"
import { ScrollView, StyleSheet, ScrollViewProps } from "react-native"
import { ThemedView } from "@/components/themed-view"

interface TabScreenProps extends ScrollViewProps {
    header?: ReactNode
}

export default function TabScreen({
    header,
    children,
    contentContainerStyle,
    ...rest
}: TabScreenProps) {
    return (
        <ThemedView style={styles.root}>
            {header}

            <ScrollView
                contentContainerStyle={[styles.content, contentContainerStyle]}
                {...rest}
            >
                {children}
            </ScrollView>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    root: {
        flex: 1
    },
    content: {
        padding: 16,
        paddingBottom: 32,
        gap: 16,
    },
})


