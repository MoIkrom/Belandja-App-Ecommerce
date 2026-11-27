import Navbar from "../_components/navbar"
import CartContent from "./_components/cart-content"

export default function CartsPage() {
    return (
        <>
            <header className="bg-[#EFF3FA] pt-[30px] h-[480px] -mb-[310px]">
                <Navbar />
            </header>
            <CartContent />
        </>
    )
}
