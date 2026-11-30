import { Image, ImageSource, StyleSheet, View } from "react-native"
import { ThemedText } from "@/components/themed-text"
import { useState } from "react"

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
    const [width, setWidth] = useState(0)

    const resolved = Image.resolveAssetSource(source)
    const ratio = resolved?.width && resolved?.height
        ? resolved.width / resolved.height
        : 16 / 9

    return (
        <View
            style={styles.imageBlock}
            onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        >
            <Image
                source={source}
                style={[styles.image, { height: width / ratio }]}
                resizeMode="contain"
                accessibilityLabel={text}
            />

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
    imageBlock : {
        width : "100%",
        alignSelf : "stretch",
        gap : 8,
    },
    image : {
        width : "100%",
        borderRadius : 12,
        resizeMode : "contain",
    },
    caption : { opacity : 0.7 },
})