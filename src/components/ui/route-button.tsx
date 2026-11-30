import { Href, useRouter } from "expo-router"
import { Pressable, PressableProps, StyleProp, StyleSheet, ViewStyle } from "react-native"
import { ThemedText } from "../themed-text"
import { ReactNode } from "react"
import { Colors } from "@/constants/theme"

interface BaseProps extends Omit<PressableProps, "children" | "style"> {
    text? : string
    children? : ReactNode
    style? : StyleProp<ViewStyle>
}

type RouteButtonProps = BaseProps & (
    | {
        to : Href
        goBack? : never
    } | {
        goBack : true | number
        to? : never
    }
)

export default function RouteButton({ text, to, goBack, children, style, onPress, ...rest } : RouteButtonProps) {
    const router = useRouter()

    return (
        <Pressable
            style={[styles.button, style]}
            onPress={(e) => {
                onPress?.(e)

                if (to) {
                    router.push(to)

                    return
                }

                if (goBack && typeof goBack === "boolean") {
                    router.back()
                    return
                }

                if (goBack && typeof goBack === "number") {
                    router.dismiss(goBack)
                    return
                }
            }}
            {...rest}
        >
            {text && (
                <ThemedText style={styles.buttonText}>
                    {text}
                </ThemedText>
            )}
            
            {children}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    button : {
        backgroundColor : Colors.light.accentColor,
        borderRadius : 12,
        padding : 12
    },
    buttonText : {
        color : Colors.light.background,
        textAlign : "center"
    }
})