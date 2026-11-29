import { View, Text, StyleSheet } from "react-native";
import { ThemedView } from "../themed-view";
import { Colors } from "@/constants/theme";

interface BulletResultProps {
    answers : BulletProps[]
}

interface BulletProps {
    question : string
    answer : string
    isCorrect : boolean
    correctAnswer : string
}

export default function BulletResult({ answers } : BulletResultProps) {
    return (
        <ThemedView style={styles.wrapper}>
            {answers.map((answer, index) => (
                <ThemedView key={index} style={styles.answerWrapper} >
                    <View style={styles.answerNumberWrapper} >
                        <Text style={styles.answerNumber} >
                            {index + 1}
                        </Text>
                    </View>

                    <View style={styles.answerTextsWrapper}>
                        <Text style={styles.answerQuestion}>
                            {answer.question}
                        </Text>

                        <Text style={[styles.answer, answer.isCorrect ? styles.answerRight : styles.answerWrong]}>
                            Jawaban kamu : {answer.answer}
                        </Text>

                        {!answer.isCorrect && (
                            <Text style={styles.correctAnswer}>
                                Jawaban : {answer.correctAnswer}
                            </Text>
                        )}
                    </View>

                    <View style={styles.answerCorrectChecklist}>
                        {answer.isCorrect}
                    </View>
                </ThemedView>
            ))}
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    wrapper : {
        gap : 12
    },
    answerWrapper : {
        borderWidth : 2,
        borderRadius : 16,
        padding : 12,
        minHeight : 100,
        flexDirection : "row",
        justifyContent : "space-between",
        gap : 16
    },
    answerNumberWrapper : {
        width : 40,
        height : 40,
        backgroundColor : Colors.light.secondaryColor,
        alignItems : "center",
        justifyContent : "center",
        borderRadius : "100%"
    },
    answerNumber : {
        color : Colors.light.text,
        fontWeight : "bold",
        fontSize : 20
    },
    answerTextsWrapper : {
        flex : 1,
        flexDirection : "column",
    },
    answerQuestion : {
        fontSize : 20,
        fontWeight : "bold"
    },
    answer : {
        
    },
    answerRight : {
        color : Colors.light.right
    },
    answerWrong : {
        color : Colors.light.wrong
    },
    correctAnswer : {

    },
    answerCorrectChecklist : {

    }
})
