import HeroCarousel from "@/components/ui/hero-carousel"
import Category from "@/components/ui/select"
import TabHeader from "@/components/ui/tab-header"
import TabScreen from "@/components/ui/tab-screen"
import { indexCategoryOptions, carouselItems } from "@/constants/data"
import React from "react"

export default function HomePage() {
	return (
		<TabScreen header={(
			<TabHeader />
		)}>
			<HeroCarousel items={carouselItems} />

			<Category text="Pilih kategori" options={indexCategoryOptions} />
		</TabScreen>
	)
}