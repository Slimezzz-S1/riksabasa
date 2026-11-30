import { View, Text, StyleSheet } from "react-native"
import { ThemedView } from "@/components/themed-view"
import { Colors } from "@/constants/theme"
import { Image } from "expo-image"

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
                <ThemedView key={index} style={[styles.answerWrapper, answer.isCorrect ? styles.answerRight : styles.answerWrong]} >
                    <View style={styles.circleWrapper}>
                        <View style={[styles.circle, styles.circleNumber]} >
                            <Text style={styles.answerNumber} >
                                {index + 1}
                            </Text>
                        </View>

                        <View style={styles.circle}>
                            <Image source={answer.isCorrect ? require("@/assets/checks/check-mark/fluent-emoji-high-contrast--check-mark.svg") : require("@/assets/checks/cross-mark/emojione-monotone--cross-mark.svg")}
                                style={styles.mark}
                                contentFit="contain"
                                tintColor={answer.isCorrect ? Colors.light.right : Colors.light.wrong}
                            />
                        </View>
                    </View>

                    <View style={styles.answerTextsWrapper}>
                        <Text style={styles.Question}>
                            {answer.question}
                        </Text>

                        <Text style={[styles.answer, answer.isCorrect ? styles.answerRight : styles.answerWrong]}>
                            Jawaban kamu : {answer.answer}
                        </Text>

                        {!answer.isCorrect && (
                            <Text style={styles.correctAnswer}>
                                Jawaban yang benar : {answer.correctAnswer}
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
        borderColor : Colors.light.right,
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
    Question : {
        fontSize : 18,
        fontWeight : "bold"
    },
    answer : {
        
    },
    answerRight : {
        color : Colors.light.right,
        borderColor : Colors.light.right
    },
    answerWrong : {
        color : Colors.light.wrong,
        borderColor : Colors.light.wrong
    },
    correctAnswer : {

    },
    answerCorrectChecklist : {

    },
    circleWrapper : {
        gap : 12
    },
    mark : {
        width: 24,
        height: 24
    },
    circle : {
        width : 40,
        height : 40,
        alignItems : "center",
        justifyContent : "center",
        borderRadius : "100%",
    },
    circleNumber : {
        backgroundColor : Colors.light.secondaryColor,
    },
})
