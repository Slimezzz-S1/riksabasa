// components/material/content-block.tsx
import { Image, ImageSource, StyleSheet, View } from "react-native"
import { ThemedText } from "@/components/themed-text"

export interface TextContent {
	type : "text"
	text : string
}

export interface ImageContent {
	type : "image"
	text? : string
	source : ImageSource
}

export type Content = TextContent | ImageContent

function TextBlock({ text } : Pick<TextContent, "text">) {
	return <ThemedText>{text}</ThemedText>
}

function ImageBlock({ source, text } : Pick<ImageContent, "source" | "text">) {
	return (
		<View style={styles.imageBlock}>
			<Image source={source} style={styles.image} accessibilityLabel={text} />

			{text && (
				<ThemedText style={styles.caption}>
					{text}
				</ThemedText>
			)}
		</View>
	)
}

export default function ContentBlock({ content } : { content : Content }) {
	switch (content.type) {
		case "text":
			return <TextBlock text={content.text} />
		case "image":
			return <ImageBlock source={content.source} text={content.text} />
	}
}

const styles = StyleSheet.create({
	imageBlock : { gap : 8 },
	image : { width : "100%", aspectRatio : 16 / 9, borderRadius : 12 },
	caption : { opacity : 0.7 },
})