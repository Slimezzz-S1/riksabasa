import HeroBanner from "@/components/ui/hero-banner"
import Select from "@/components/ui/select"
import TabHeader from "@/components/ui/tab-header"
import TabScreen from "@/components/ui/tab-screen"
import { materialCategoryOptions } from "@/constants/data"

export default function MaterialScreen() {
    return (
        <TabScreen header={(
			<TabHeader />
		)}>
			<HeroBanner text="Pelajari materi dengan mudah dan menyenangkan!" />

            <Select text="Pilih kategori" options={materialCategoryOptions} />
        </TabScreen>
    )
}





