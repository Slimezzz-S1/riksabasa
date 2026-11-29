import { View, Text, StyleSheet } from "react-native"
import { ThemedView } from "@/components/themed-view"
import { Colors } from "@/constants/theme"

interface ProgressBarProps {
    currentQuestion : number
    questionLength : number
}

export default function ProgressHeader({ currentQuestion, questionLength }: ProgressBarProps) {
    const percent = questionLength > 0 ? Math.min(100, (currentQuestion / questionLength) * 100) : 0

    return (
        <ThemedView style={styles.wrapper}>
            <View style={styles.progressTextWrapper}>
                <Text style={styles.progressText}>
                    {currentQuestion}/{questionLength}
                </Text>
            </View>

            <View style={styles.progress}>
                <View style={[styles.progressInner, { width: `${percent}%` }]} />
            </View>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        gap: 8,
    },
    progressTextWrapper: {
        alignItems: "flex-end",
    },
    progressText: {
        fontSize: 14,
        opacity: 0.7,
    },
    progress: {
        height: 10,
        borderRadius: 5,
        backgroundColor: "#8884",
        overflow: "hidden",
    },
    progressInner: {
        height: "100%",
        borderRadius: 5,
        backgroundColor: Colors.light.accentColor
    },
    progressRoot : {
        color : Colors.light.accentColor
    },
})
