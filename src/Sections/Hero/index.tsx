import { QuoteForm } from "@/components/QuoteForm"
import { QuoteResults } from "@/components/QuoteResults"
import { getQuotesProgressively } from "@/services/shippingApi"
import { ShippingQuote } from "@/types"
import { useAuth } from "@clerk/clerk-react"
import { useState } from "react"

const Hero = () => {
	const auth = useAuth()
	const [quotes, setQuotes] = useState<ShippingQuote[]>([])
	const [isLoadingQuotes, setIsLoadingQuotes] = useState(false)
	const [hasSearched, setHasSearched] = useState(false)

	const handleQuoteSubmit = async (
		originZipCode: string,
		destinationZipCode: string,
		length: string,
		width: string,
		height: string,
		weight: string
	) => {
		setIsLoadingQuotes(true)
		setQuotes([])
		setHasSearched(true)

		const token = await auth.getToken()

		try {
			await getQuotesProgressively(
				{ originZipCode, destinationZipCode, length, width, height, weight },
				token,
				(newQuote: ShippingQuote[]) => {
					setQuotes(prevQuotes => [...prevQuotes, ...newQuote])
					window.scrollTo({ top: 1200, behavior: "smooth" })
				}
			)
		} catch (error) {
			console.error("Error fetching quotes:", error)
		} finally {
			setIsLoadingQuotes(false)
		}
	}

	return (
		<main className="pt-32 pb-24">
			<div className="max-w-7xl mx-auto px-6 lg:px-8">
				{/* Hero Content */}
				<div className="text-center mb-20 animate-slide-up">
					<div className="flex items-center justify-center mb-8">
						<div className="text-center">
							<h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 leading-tight">
								Todas las paqueterías
								<span className="text-6xl md:text-7xl premium-gradient-text block">
									un solo reino
								</span>
							</h1>
						</div>
					</div>
				</div>

				{/* Quote Form */}
				<div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
					<QuoteForm onSubmit={handleQuoteSubmit} isLoading={isLoadingQuotes} />
				</div>

				{/* Quote Results */}
				<div className="animate-slide-up" style={{ animationDelay: "0.4s" }}>
					<QuoteResults
						quotes={quotes}
						isLoading={isLoadingQuotes}
						hasSearched={hasSearched}
					/>
				</div>
			</div>
		</main>
	)
}
export default Hero
