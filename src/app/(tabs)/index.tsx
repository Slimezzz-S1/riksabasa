import HeroCarousel from "@/components/ui/hero-carousel";
import Category, { OptionProps } from "@/components/ui/select";
import TabHeader from "@/components/ui/tab-header";
import TabScreen from "@/components/ui/tab-screen";
import { indexItems } from "@/constants/data";
import React from "react";
import { StyleSheet } from "react-native";

export default function HomePage() {
	const categories : OptionProps[] = [
		{
			title : "Bahasa Indonesia",
			description : "tata bahasa, EYD, dan kosakata baku",
			url : {
				pathname : "/difficulty",
				params : {
					category : "bahasa-indonesia",
					title : "Bahasa Indonesia"
				}
			},
			imageUrl : require("@/assets/categories/bahasa-indonesia.jpeg")
		},
		{
			title : "Bahasa Sunda",
			description : "Undak-usuk basa, babasan, dan aksara",
			url : {
				pathname : "/difficulty",
				params : {
					category : "bahasa-sunda",
					title : "Bahasa Sunda"
				}
			},
			imageUrl : require("@/assets/categories/bahasa-sunda.jpeg")
		},
		{
			title : "Sastra indonesia",
			description : "Apresiasi puisi, prosa, dan majas",
			url : {
				pathname : "/difficulty",
				params : {
					category : "sastra-indonesia",
					title : "Sastra Indonesia"
				}
			},
			imageUrl : require("@/assets/categories/sastra-indonesia.jpeg")
		},
	]

	return (
		<TabScreen header={(
			<TabHeader />
		)}>
			<HeroCarousel items={indexItems} />

			<Category text="Choose" options={categories} />
		</TabScreen>
	)
}