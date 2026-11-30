import { getImageUrl } from "@/lib/supabase";
import prisma from "../../../../../lib/prisma";
import { cache } from "react";

export async function getCategories() {
    try {
        const categories = await prisma.category.findMany({
            include: {
                _count: {
                    select: {
                        products: true
                    }
                }
            }
        })

        return categories
    } catch (error) {
        console.log(error);
        return []
    }
}

export const getProducts = cache(async function getProducts() {
    try {
        const products = await prisma.product.findMany({
            select: {
                images: true,
                id: true,
                name: true,
                category: {
                    select: {
                        name: true
                    }
                },
                price: true
            }
        })

        return products.map((item) => ({
            ...item,
            image_url: getImageUrl(item.images[0], 'products')
        }))
    } catch (error) {
        console.log(error);
        return []
    }
})

export async function getBrands() {
    try {
        const brands = await prisma.brand.findMany({
            select: {
                logo: true,
                id: true
            }
        })

        const response = brands.map((item) => {
            return {
                ...item,
                logo_url: getImageUrl(item.logo, 'brands')
            }
        })

        return response
    } catch (error) {
        console.log(error);
        return []
    }
}