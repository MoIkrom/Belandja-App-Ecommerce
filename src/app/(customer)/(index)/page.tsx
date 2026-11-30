/* eslint-disable @next/next/no-img-element */
import React, { Suspense } from "react";
import Navbar from "./_components/navbar";
import ListCategory from "./_components/list-category";
import ListProducts from "./_components/list-products";
import ListBrands from "./_components/list-brands";
import Link from "next/link";

export default function LandingPage() {
	return (
		<>
			<header className="bg-[#EFF3FA] pt-5 pb-10 sm:pt-[30px] sm:pb-[50px]">
				<Navbar />
				<div className="container max-w-[1130px] mx-auto mt-8 flex flex-col items-center justify-between gap-8 text-center sm:mt-[50px] lg:flex-row lg:gap-1 lg:text-left">
					<div className="flex max-w-xl flex-col items-center gap-6 lg:items-start lg:gap-[30px]">
						<div className="flex items-center gap-[10px] p-[8px_16px] rounded-full bg-white w-fit">
							<div className="w-[22px] h-[22px] flex shrink-0">
								<img src="assets/icons/crown.svg" alt="icon" />
							</div>
							<p className="text-left text-sm font-semibold">
								Most Popular 100th Product in Belanja
							</p>
						</div>
						<div className="flex flex-col gap-[14px]">
							<h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-[55px] lg:leading-[55px]">
								Working Faster 10x
							</h1>
							<p className="text-base leading-7 text-[#6A7789] sm:text-lg sm:leading-[34px]">
								Dolor si amet lorem super-power features riches
								than any other platform devices AI integrated.
							</p>
						</div>
						<div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
							<Link
								href="/categories"
								className="p-[18px_24px] rounded-full font-semibold bg-[#0D5CD7] text-white"
							>
								Shop Categories
							</Link>
							<Link
								href="/catalogs"
								className="p-[18px_24px] rounded-full font-semibold bg-white"
							>
								Browse Products
							</Link>
						</div>
					</div>
					<div className="relative flex h-[240px] w-full max-w-[588px] overflow-hidden sm:h-[320px] lg:h-[360px] lg:shrink-0">
						<img
							src="/assets/banners/mba13-m2-digitalmat-gallery-1-202402-Photoroom 2.png"
							className="object-contain"
							alt="MacBook laptop"
							width="588"
							height="360"
							fetchPriority="high"
							decoding="async"
						/>
						<div className="absolute top-[60%] bg-white p-[14px_16px] rounded-3xl flex items-center gap-[10px]">
							<div className="w-12 h-12 flex shrink-0 rounded-full items-center justify-center bg-[#FFC736] overflow-hidden">
								<img
									src="/assets/icons/code-circle.svg"
									className="w-6 h-6"
									alt=""
									width="24"
									height="24"
								/>
							</div>
							<p className="font-semibold text-sm">
								Bonus Mac OS <br /> Capitan Pro
							</p>
						</div>
						<div className="absolute right-0 top-[30%] bg-white p-[14px_16px] rounded-3xl flex flex-col items-center gap-[10px]">
							<div className="w-12 h-12 flex shrink-0 rounded-full items-center justify-center bg-[#FFC736] overflow-hidden">
								<img
									src="/assets/icons/star-outline.svg"
									className="w-6 h-6"
									alt=""
									width="24"
									height="24"
								/>
							</div>
							<p className="font-semibold text-sm text-center">
								Include <br /> Warranty
							</p>
						</div>
					</div>
				</div>
				<div className="container max-w-[1130px] mx-auto mt-8 flex flex-wrap items-center justify-center gap-5 sm:mt-[50px] sm:gap-10">
					<div className="flex items-center gap-[10px]">
						<div className="w-[50px] h-[50px] flex shrink-0 rounded-full border-[5px] border-white overflow-hidden">
							<img
							src="assets/photos/p2.png"
								className="w-full h-full object-cover"
								alt="photo"
							/>
						</div>
						<div className="flex flex-col gap-[2px]">
							<p className="font-semibold text-sm leading-[22px]">
								Awesome product!
							</p>
							<p className="text-xs leading-[18px]">
								Jemmie Pemilia
							</p>
						</div>
					</div>
					<div className="flex items-center gap-[10px]">
						<div className="w-[50px] h-[50px] flex shrink-0 rounded-full border-[5px] border-white overflow-hidden">
							<img
								src="assets/photos/p2.png"
								className="w-full h-full object-cover"
								alt="photo"
							/>
						</div>
						<div className="flex flex-col gap-[2px]">
							<p className="font-semibold text-sm leading-[22px]">
								Money saver 25%
							</p>
							<p className="text-xs leading-[18px]">
								Angga Risky
							</p>
						</div>
					</div>
					<div className="flex items-center gap-[10px]">
						<div className="w-[50px] h-[50px] flex shrink-0 rounded-full border-[5px] border-white overflow-hidden">
							<img
							src="assets/photos/p2.png"
								className="w-full h-full object-cover"
								alt="photo"
							/>
						</div>
						<div className="flex flex-col gap-[2px]">
							<p className="font-semibold text-sm leading-[22px]">
								I love the warranty
							</p>
							<p className="text-xs leading-[18px]">
								Petina Malaka
							</p>
						</div>
					</div>
					<div className="flex items-center gap-[10px]">
						<div className="w-[50px] h-[50px] flex shrink-0 rounded-full border-[5px] border-white overflow-hidden">
							<img
								src="assets/photos/p4.png"
								className="w-full h-full object-cover"
								alt="photo"
							/>
						</div>
						<div className="flex flex-col gap-[2px]">
							<p className="font-semibold text-sm leading-[22px]">
								Big deals ever!
							</p>
							<p className="text-xs leading-[18px]">
								Udin Sarifun
							</p>
						</div>
					</div>
				</div>
			</header>
			<section
				id="content"
				className="container max-w-[1130px] mx-auto flex flex-col gap-10 pt-10 pb-16 sm:gap-[50px] sm:pt-[50px] sm:pb-[100px]"
			>
				<Suspense fallback={<span>Loading...</span>}>
					<ListCategory />
				</Suspense>
				<Suspense fallback={<span>Loading...</span>}>

                <ListProducts
					title={
						<>
							Most Picked <br /> Quality Products
						</>
					}
				/>
                </Suspense>
				
                    <Suspense fallback={<span>Loading...</span>}>
                    <ListBrands />
                    </Suspense>

				<Suspense fallback={<span>Loading...</span>}>
                <ListProducts
					title={
						<>
							New Releases <br /> From Official Stores
						</>
					}
				/>
                </Suspense>
			</section>
		</>
	);
}
