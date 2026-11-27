const { PrismaClient, ProductStock } = require("@prisma/client")

const prisma = new PrismaClient()

async function findOrCreate(model, name, data) {
    const existing = await model.findFirst({ where: { name } })
    return existing ?? model.create({ data: { name, ...data } })
}

async function main() {
    const [smartphones, computers, audio] = await Promise.all([
        findOrCreate(prisma.category, "Smartphones", {}),
        findOrCreate(prisma.category, "Computers", {}),
        findOrCreate(prisma.category, "Audio", {})
    ])

    const [apple, microsoft, huawei] = await Promise.all([
        findOrCreate(prisma.brand, "Apple", { logo: "/assets/logos/apple.svg" }),
        findOrCreate(prisma.brand, "Microsoft", { logo: "/assets/logos/microsoft.svg" }),
        findOrCreate(prisma.brand, "Huawei", { logo: "/assets/logos/huawei.svg" })
    ])

    const jakarta = await findOrCreate(prisma.location, "Jakarta", {})

    const products = [
        {
            name: "iPhone 15 Pro (Demo)",
            description: "Demo product for testing the category, cart, and checkout flow.",
            price: 19999000n,
            stock: ProductStock.ready,
            images: ["/assets/thumbnails/iphone15pro-digitalmat-gallery-3-202309-Photoroom 1.png"],
            category_id: smartphones.id,
            brand_id: apple.id,
            location_id: jakarta.id
        },
        {
            name: "iMac 24-inch (Demo)",
            description: "Demo all-in-one desktop product for testing the shopping flow.",
            price: 22999000n,
            stock: ProductStock.ready,
            images: ["/assets/thumbnails/imac24-digitalmat-gallery-1-202310-Photoroom 1.png"],
            category_id: computers.id,
            brand_id: apple.id,
            location_id: jakarta.id
        },
        {
            name: "AirPods Max (Demo)",
            description: "Demo wireless headphones for testing the shopping flow.",
            price: 8999000n,
            stock: ProductStock.ready,
            images: ["/assets/thumbnails/airpods-max-select-skyblue-202011-Photoroom 1.png"],
            category_id: audio.id,
            brand_id: apple.id,
            location_id: jakarta.id
        },
        {
            name: "Huawei Smartphone (Demo)",
            description: "Demo smartphone product for testing category browsing and checkout.",
            price: 10999000n,
            stock: ProductStock.ready,
            images: ["/assets/thumbnails/color_back_green__buxxfjccqjzm_large_2x-Photoroom 1.png"],
            category_id: smartphones.id,
            brand_id: huawei.id,
            location_id: jakarta.id
        },
        {
            name: "Microsoft Desktop (Demo)",
            description: "Demo computer product for testing category browsing and checkout.",
            price: 15999000n,
            stock: ProductStock.ready,
            images: ["/assets/thumbnails/ea49dfcfcaa4513d799050c989d2f177.png"],
            category_id: computers.id,
            brand_id: microsoft.id,
            location_id: jakarta.id
        }
    ]

    for (const product of products) {
        const existing = await prisma.product.findFirst({
            where: { name: product.name }
        })

        if (existing) {
            await prisma.product.update({
                where: { id: existing.id },
                data: product
            })
        } else {
            await prisma.product.create({ data: product })
        }
    }

    const [categoryCount, productCount] = await Promise.all([
        prisma.category.count(),
        prisma.product.count()
    ])
    console.log(
        `Seeded ${products.length} demo products across 3 categories. Database totals: ${categoryCount} categories, ${productCount} products.`
    )
}

main()
    .catch((error) => {
        console.error("Failed to seed demo catalog:", error)
        process.exitCode = 1
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
