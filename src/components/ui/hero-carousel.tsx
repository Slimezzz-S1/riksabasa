import { ReactElement, useState } from "react"
import { FlatList, View, useWindowDimensions } from "react-native"

export interface CarouselItemProps {
    id : string
    element : ReactElement
}
interface CarouselProps {
    items : CarouselItemProps[]
}

const GAP = 10

export default function HeroCarousel({ items, height = 350 }: CarouselProps & { height?: number }) {
    const [width, setWidth] = useState(0)

    return (
        <FlatList
            data={items}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
            renderItem={({ item }) =>
                width > 0 ? (
                    <View style={{ width, height, paddingHorizontal: GAP / 2 }}>
                        {item.element}
                    </View>
                ) : null
            }
        />
    )
}