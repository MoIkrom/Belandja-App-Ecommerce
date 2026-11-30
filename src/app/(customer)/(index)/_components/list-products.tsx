import React, { ReactNode } from "react";
import { getProducts } from "../lib/data";
import Link from "next/link";
import { rupiahFormat } from "@/lib/utils";
import CardProduct from "./card-product";

interface ListProductProps {
	title: ReactNode;
	isShowDetail?: boolean
}

export default async function ListProducts({ title, isShowDetail = true }: ListProductProps) {
	const products = await getProducts();

	return (
		<div id="picked" className="flex flex-col gap-[30px]">
			<div className="flex items-center justify-between">
				<h2 className="font-bold text-2xl leading-[34px]">{title}</h2>
				{isShowDetail && (
					<Link
					href="/catalogs"
					className="p-[12px_24px] border border-[#E5E5E5] rounded-full font-semibold"
				>
					Explore All
				</Link>
				)}
			</div>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 sm:gap-6 lg:gap-[30px]">
				{products.map((item) => (
					<CardProduct key={`${item.name + item.id}`} item={{ 
						category_name: item.category.name,
						id: item.id,
						image_url: item.image_url,
						name: item.name,
						price: Number(item.price)
					 }} />
				))}
			</div>
		</div>
	);
}
