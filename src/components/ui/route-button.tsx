import { Href, useRouter } from "expo-router"
import { Pressable, PressableProps } from "react-native"
import { ThemedText } from "../themed-text"
import { ReactNode } from "react"

interface BaseProps extends Omit<PressableProps, "children"> {
    text? : string
    children? : ReactNode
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
            style={style}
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
                <ThemedText>
                    {text}
                </ThemedText>
            )}
            
            {children}
        </Pressable>
    )
}