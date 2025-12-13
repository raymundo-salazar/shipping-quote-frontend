import { Header } from "@/components/Header"
import Hero from "./Sections/Hero"

function App() {
	return (
		<div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-purple-50">
			<Header />

			{/* Hero Section */}
			<Hero />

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
