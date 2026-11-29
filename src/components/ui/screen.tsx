import { ScrollView, StyleSheet, ScrollViewProps } from "react-native"
import { Stack } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { ThemedView } from "@/components/themed-view"

interface ScreenProps extends ScrollViewProps {
    title?: string
}

export default function Screen({ title, children, contentContainerStyle, ...rest }: ScreenProps) {
    const insets = useSafeAreaInsets()

    return (
        <ThemedView style={styles.root}>
            {title && <Stack.Screen options={{ title }} />}

            <ScrollView
                contentContainerStyle={[
                    styles.content,
                    { paddingBottom: 16 + insets.bottom },
                    contentContainerStyle,
                ]}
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
        gap: 16
    },
})