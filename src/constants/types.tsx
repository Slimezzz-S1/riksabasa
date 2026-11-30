import { ImageSource } from "react-native"
import { questionsData } from "./data"
import { OptionProps } from "@/components/ui/select"

// export const categories = ["bahasa-indonesia", "bahasa-sunda", "sastra-indonesia"] as const
export const difficulties = ["easy", "intermediate", "medium", "hard", "expert"] as const

// export type Category = typeof categories[number]
export type Category = keyof typeof questionsData
export type Difficulty = typeof difficulties[number]
export type ContentType = "text" | "image"
export type QuestionsData = {
	[C in Category]: {
		[D in Difficulty]: Quiz
	}
}

export type QuizRow = {
    category: Category
    difficulty: Difficulty
    questions: string
}

export interface Quiz {
	questions : Question[]
}

export interface TextContent {
	type : "text"
	text : string
}

export type Content = TextContent | ImageContent

export interface ImageContent {
	type : "image"
	text? : string
	source : ImageSource
}

export interface Question {
	question : string
	answers : string[]
	correctAnswer : number
}

export interface MaterialProps {
    title: string
    description: string
    contents: Content[]
}

export type MaterialDataProps = {
    [C in Category]: {
        [D in Difficulty]: MaterialProps[]
    }
}

export type MaterialCategoryOptionsData = Omit<OptionProps, "description">[]

export type indexCategoryOptionsData = OptionProps[]

export type DetailedMaterialOptionsData = Omit<OptionProps, "imageUrl">[]