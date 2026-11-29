import { StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { ThemedText } from "../themed-text"
import { Colors } from "@/constants/theme"

export default function TabHeader() {
    const insets = useSafeAreaInsets()

    return (
        <View style={[styles.header, { paddingTop: insets.top }]}>
            <ThemedText style={styles.headerTitle}>
                RiksaBasa
            </ThemedText>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
		backgroundColor: Colors.light.accentColor,
		paddingBottom: 14,
		paddingHorizontal: 16,
	},
	headerTitle: {
		color: "#fff",
		fontSize: 20,
		fontWeight: "bold",
	},
})