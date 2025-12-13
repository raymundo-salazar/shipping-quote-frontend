import { useState } from "react"
import { Header } from "@/components/Header"
import { AuthModal } from "@/components/AuthModal"
import { QuoteForm } from "@/components/QuoteForm"
import { QuoteResults } from "@/components/QuoteResults"
import { ShippingQuote } from "@/types"
import { getQuotesProgressively } from "@/services/shippingApi"

function App() {
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
	const [quotes, setQuotes] = useState<ShippingQuote[]>([])
	const [isLoadingQuotes, setIsLoadingQuotes] = useState(false)
	const [hasSearched, setHasSearched] = useState(false)

	const handleQuoteSubmit = async (originZip: string, destinationZip: string) => {
		setIsLoadingQuotes(true)
		setQuotes([])
		setHasSearched(true)

		try {
			await getQuotesProgressively(
				{ originZip, destinationZip },
				(newQuote: ShippingQuote) => {
					setQuotes(prevQuotes => [...prevQuotes, newQuote])
				}
			)
		} catch (error) {
			console.error("Error fetching quotes:", error)
		} finally {
			setIsLoadingQuotes(false)
		}
	}

	return (
		<div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-purple-50">
			<Header onLoginClick={() => setIsAuthModalOpen(true)} />

			<AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

			{/* Hero Section */}
			<main className="pt-32 pb-24">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					{/* Hero Content */}
					<div className="text-center mb-20 animate-slide-up">
						<div className="flex items-center justify-center mb-8">
							<div className="w-20 h-20 premium-gradient rounded-3xl flex items-center justify-center mr-6 animate-float">
								<span className="text-3xl">👑</span>
							</div>
							<div className="text-left">
								<h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-2 leading-tight">
									Envíos de
									<span className="premium-gradient-text block">
										Lujo Premium
									</span>
								</h1>
								<p className="text-xl text-gray-600 font-medium">
									La experiencia más exclusiva en paquetería
								</p>
							</div>
						</div>
						<p className="text-2xl text-gray-700 max-w-4xl mx-auto mb-12 leading-relaxed font-light">
							Descubre el servicio de envíos más sofisticado de México. Compara las
							mejores opciones premium y disfruta de un servicio excepcional con
							seguimiento en tiempo real y soporte personalizado.
						</p>

						{/* Premium badges */}
						<div className="flex flex-wrap items-center justify-center gap-4 mb-12">
							<div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full premium-shadow border border-white/50">
								<span className="text-sm font-semibold text-gray-700">
									🏆 Servicio Galardonado
								</span>
							</div>
							<div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full premium-shadow border border-white/50">
								<span className="text-sm font-semibold text-gray-700">
									⚡ Entrega Express
								</span>
							</div>
							<div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full premium-shadow border border-white/50">
								<span className="text-sm font-semibold text-gray-700">
									🛡️ Seguro Premium
								</span>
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

			{/* Premium Features Section */}
			<section className="py-24 bg-linear-to-r from-white via-purple-50/30 to-white">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="text-4xl font-bold premium-gradient-text mb-6">
							Experiencia Premium Incomparable
						</h2>
						<p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
							Cada detalle ha sido diseñado para ofrecerte el más alto nivel de
							servicio
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-12">
						<div className="text-center group">
							<div className="relative mb-8">
								<div className="w-24 h-24 premium-gradient rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500 premium-shadow-lg">
									<span className="text-4xl">⚡</span>
								</div>
								<div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
							</div>
							<h3 className="text-2xl font-bold text-gray-900 mb-4">
								Velocidad Excepcional
							</h3>
							<p className="text-gray-600 leading-relaxed text-lg">
								Cotizaciones instantáneas de las mejores paqueterías premium.
								Resultados en tiempo real con la más alta precisión.
							</p>
						</div>

						<div className="text-center group">
							<div className="relative mb-8">
								<div className="w-24 h-24 premium-gradient rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500 premium-shadow-lg">
									<span className="text-4xl">💎</span>
								</div>
								<div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-400 rounded-full animate-pulse"></div>
							</div>
							<h3 className="text-2xl font-bold text-gray-900 mb-4">
								Calidad Premium
							</h3>
							<p className="text-gray-600 leading-relaxed text-lg">
								Solo trabajamos con las paqueterías más prestigiosas y confiables.
								Cada envío es tratado con el máximo cuidado y profesionalismo.
							</p>
						</div>

						<div className="text-center group">
							<div className="relative mb-8">
								<div className="w-24 h-24 premium-gradient rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500 premium-shadow-lg">
									<span className="text-4xl">🛡️</span>
								</div>
								<div className="absolute -top-2 -right-2 w-8 h-8 bg-green-400 rounded-full animate-pulse"></div>
							</div>
							<h3 className="text-2xl font-bold text-gray-900 mb-4">
								Seguridad Total
							</h3>
							<p className="text-gray-600 leading-relaxed text-lg">
								Seguimiento en tiempo real, seguro premium incluido y soporte
								personalizado 24/7 para tu completa tranquilidad.
							</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}

export default App
