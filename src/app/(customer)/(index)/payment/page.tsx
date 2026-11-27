import Navbar from "../_components/navbar"
import PaymentContent from "./_components/payment-content"

export default function PaymentPage() {
    return (
        <>
            <header className="bg-[#EFF3FA] pt-[30px] pb-[50px]">
                <Navbar />
            </header>
            <PaymentContent />
        </>
    )
}
