import { StyleSheet } from "react-native"
import { ThemedText } from "../themed-text"
import { ThemedView } from "../themed-view"

interface QuizHeroProps {
    text : string
}

export default function QuizHero({ text } : QuizHeroProps) {
    return (
        <ThemedView>
            <ThemedText style={styles.resultQuiz}>
                {text}
            </ThemedText>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    resultQuiz : {
		fontWeight : "bold",
		fontSize : 24,
		textAlign : "center"
	}
})