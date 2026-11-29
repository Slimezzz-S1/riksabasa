import { Image, ImageSource, StyleSheet, View } from "react-native"
import { ThemedView } from "../themed-view"
import { ThemedText } from "../themed-text"
import { Colors } from "@/constants/theme"

interface HeroBannerProps {
    text : string
    imageSource? : ImageSource
    height? : number
}

export default function HeroBanner({ text, imageSource, height = 350 } : HeroBannerProps) {
    return (
        <ThemedView style={[styles.root, { height }]}>
            <Image source={require("@/assets/index/hero-background.jpeg")} style={styles.background} />

            <View style={imageSource ? styles.textWrapperWithImage : styles.textWrapperFull}>
                <ThemedText style={styles.text}>
                    {text}
                </ThemedText>
            </View>

            {imageSource && (
                <View style={styles.imageWrapper}>
                    <Image source={imageSource} style={styles.image} />
                </View>
            )}
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    root : {
        backgroundColor : Colors.light.accentColor,
        padding : 24,
        paddingBottom : 0,
        borderRadius : 20,
        flexDirection : "row",
        justifyContent : "space-between",
        overflow : "hidden",
    },
    textWrapperWithImage : {
        justifyContent : "center",
        width : "50%",
    },
    textWrapperFull : {
        justifyContent : "center",
        width : "100%",
    },
    text : {
        color : "white",
        fontSize : 30,
        lineHeight : 30 * 1.15,
    },
    background : {
        position : "absolute",
        top : 0,
        left : "-50%",
        resizeMode : "contain",
    },
    imageWrapper : {
        width : 200,
        height : "100%",
        overflow : "hidden",
    },
    image : {
        position : "absolute",
        top : 0,
        left : 0,
        width : "100%",
        aspectRatio : 2 / 3,
    },
})