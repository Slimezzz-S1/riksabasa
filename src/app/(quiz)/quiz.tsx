import { ThemedText } from "@/components/themed-text"
import { ThemedView } from "@/components/themed-view"
import BulletResult from "@/components/ui/bullet-result"
import { names, questionsAmount, questionsData } from "@/constants/data"
import { Colors } from "@/constants/theme"
import { categories, type Category, type Difficulty, type Question, type Quiz } from "@/constants/types"
import { shuffleAnswers, shuffle } from "@/lib/shuffle"
import { Stack, useLocalSearchParams, useRouter } from "expo-router"
import { useState } from "react"
import { Pressable, ScrollView, StyleSheet, View, Text } from "react-native"
import Screen from "@/components/ui/screen"
import RouteButton from "@/components/ui/route-button"

export default function QuizScreen() {
	const { category, difficulty } = useLocalSearchParams<{
		category: Category
		difficulty: Difficulty
	}>()
	
	const [questions] = useState<Question[]>(
		shuffle(
			(questionsData[category]?.[difficulty]?.questions ?? [])
			.map(shuffleAnswers)
		)
		.slice(0, questionsAmount[difficulty])
	)

	
	if (questions.length === 0) {
		// throw new 
		return (
			<ThemedView style={styles.center}>
				<ThemedText>
					Error : Tidak ada Pertanyaan
				</ThemedText>
			</ThemedView>
		)
	}

	if (questions.length < questionsAmount[difficulty]) {
		return (
			<ThemedView style={styles.center}>
				<ThemedText>
					Error : Pertanyaan tidak cukup
				</ThemedText>
			</ThemedView>
		)
	}

	return (
		<QuizContent questions={questions} category={category} difficulty={difficulty} />
	)
}

interface QuizContentProps {
	questions : Question[]
	category : Category
	difficulty : Difficulty
}

function QuizContent({ questions, category, difficulty } : QuizContentProps) {
	const router = useRouter()
	const [index, setIndex] = useState(0)
	const [pickedAnswer, setPickedAnswer] = useState<(number | null)[]>(() => questions.map(() => null))
	const [finished, setFinished] = useState(false)

	const allAnswered = pickedAnswer.every((p) => p !== null)

	const pick = (answerIndex: number) => setPickedAnswer((prev) => prev.map((p, i) => (i === index ? answerIndex : p)))

  	const score = pickedAnswer.filter((p, i) => p === questions[i].correctAnswer).length;

  	// RESULT

	if (finished) {
		const bulletAnswers = questions.map((q, i) => ({
			question: q.question,
			answer: pickedAnswer[i] !== null ? q.answers[pickedAnswer[i]!] : "-",
			isCorrect: pickedAnswer[i] === q.correctAnswer,
			correctAnswer: q.answers[q.correctAnswer],
		}))

		return (
			<Screen title="Hasil">
				<ThemedText style={styles.resultQuiz}>
					{names[category] + " - " + names[difficulty]}
				</ThemedText>

				<ThemedText style={styles.score}>
					{score} / {questions.length}
				</ThemedText>

				<BulletResult answers={bulletAnswers} />

				<Pressable style={styles.primary} onPress={() => router.dismiss(2)}>
					<ThemedText style={styles.primaryText}>
						Selesai
					</ThemedText>
				</Pressable>
			</Screen>
		)
	}

	// QUESTION

	return (
		<QuizScreenQuestion
			questions={questions}
			allAnswered={allAnswered}
			currentQuestionIndex={index}
			onFinish={() => setFinished(true)}
			onNextQuestion={() => setIndex(prev => prev + 1)}
			onPreviousQuestion={() => setIndex(prev => prev - 1)}
			onPickAnswer={(i) => pick(i)}
			pickedAnswer={pickedAnswer}
			category={category}
			difficulty={difficulty}
		/>
	)
}

interface QuizScreenQuestionProps {
	questions : Question[]
	currentQuestionIndex : number
	onFinish : () => void
	allAnswered : boolean
	onPickAnswer : (i : number) => void
	pickedAnswer : (number | null)[]
	onNextQuestion : () => void
	onPreviousQuestion : () => void
	category : Category
	difficulty : Difficulty
}

function QuizScreenQuestion({ questions, currentQuestionIndex, onFinish, allAnswered, onPickAnswer, pickedAnswer, onNextQuestion, onPreviousQuestion, category, difficulty } : QuizScreenQuestionProps) {
	const currentQuestion = questions[currentQuestionIndex]
	const isLast = currentQuestionIndex === questions.length - 1

	return (
		<Screen title={names[category] + " - " + names[difficulty]}>
			<ProgressHeader currentQuestion={currentQuestionIndex + 1} questionLength={questions.length} />

			<ThemedView style={styles.questionWrapper}>
				<ThemedText style={styles.question}>
					{currentQuestion.question}
				</ThemedText>
			</ThemedView>

			<AnswerChoices answers={currentQuestion.answers} onPickAnswer={onPickAnswer} pickedAnswer={pickedAnswer[currentQuestionIndex]} />

			<View style={styles.navRow}>
				<Pressable
					style={[styles.secondary, currentQuestionIndex === 0 && styles.disabled]}
					disabled={currentQuestionIndex === 0}
					onPress={onPreviousQuestion}
				>
					<ThemedText>
						Back
					</ThemedText>
				</Pressable>

				{isLast ? (
					<Pressable
						style={[styles.primary, !allAnswered && styles.disabled]}
						disabled={!allAnswered}
						onPress={onFinish}
					>
					<ThemedText style={styles.primaryText}>
						Finish
					</ThemedText>
					</Pressable>
				) : (
					<Pressable
						style={styles.primary}
						onPress={onNextQuestion}
					>
					<ThemedText style={styles.primaryText}>
						Next
					</ThemedText>
					</Pressable>
				)}
			</View>
		</Screen>
	)
}

interface AnswerChoicesProps {
	answers : Question["answers"]
	pickedAnswer : number | null
	onPickAnswer : (i : number) => void
}

function AnswerChoices({ answers, pickedAnswer, onPickAnswer } : AnswerChoicesProps) {
	return answers.map((answer, i) => {
		const selected = pickedAnswer === i

		return (
			<Pressable
				key={i}
				onPress={() => onPickAnswer(i)}
				style={[styles.answer, selected && styles.answerSelected]}
			>
				<View style={styles.answerCircle}>
					<Text style={styles.answerCircleText}>
						{["A", "B", "C", "D"][i]}
					</Text>
				</View>

				<ThemedText style={{...(selected ? styles.answerSelectedText : {}), ...styles.answerText}}>
					{answer}
				</ThemedText>
			</Pressable>
		)
	})
}

interface ProgressBarProps {
	currentQuestion : number
	questionLength : number
}

function ProgressHeader({ currentQuestion, questionLength }: ProgressBarProps) {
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
	root: {
		flex: 1,
		padding : 12,
		gap : 12
	},
	questionWrapper : {
		backgroundColor : Colors.light.accentColor,
		padding : 16,
		borderRadius : 16,
		minHeight : 100,
	},
	question: {
		fontSize: 22,
		fontWeight: "bold",
		marginBottom: 12,
		color : Colors.light.background,
	},
	center: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center"
	},
	container: {
		gap: 12
	},
	answer: {
		padding: 16,
		borderRadius: 12,
		borderWidth: 2,
		borderColor: "#8884",
		flexDirection : "row",
		alignItems : "center",
		gap : 22
	},
	answerText : {
		flex : 1,
		fontSize : 24
	},
	answerSelected: {
		backgroundColor: Colors.light.accentColor,
		borderColor: Colors.light.lightAccentColor
	},
	answerSelectedText: {
		color: "#fff",
	},
	answerCircle: {
		backgroundColor: Colors.light.secondaryColor,
		width: 44,
		height: 44,
		alignItems: "center",
		justifyContent: "center",
		borderRadius: 22,
		flexShrink: 0,
	},
	answerCircleText : {
		color : "white",
		fontSize : 24
	},
	navRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		marginTop: 16
	},
	primary: {
		backgroundColor: Colors.light.accentColor,
		paddingVertical: 14,
		paddingHorizontal: 28,
		borderRadius: 12,
		alignItems: "center",
	},
	primaryText: {
		color: "#fff",
		fontWeight: "600"
	},
	secondary: {
		paddingVertical: 14,
		paddingHorizontal: 28,
		borderRadius: 12,
		borderWidth: 2,
		borderColor: "#8884",
	},
	disabled: {
		opacity: 0.4
	},
	score: {
		fontSize: 48,
		fontWeight: "bold",
		textAlign: "center",
		marginVertical: 24,
		lineHeight : 48 * 1.25
	},
	reviewItem: {
		gap: 4,
		marginBottom: 12
	},
	reviewQuestion: {
		fontWeight: "600"
	},
	resultQuiz : {
		fontWeight : "bold",
		fontSize : 24,
		textAlign : "center"
	}
})