import React, { useState } from "react"
import {
	Search,
	MapPin,
	Loader2,
	MoveVertical,
	MoveHorizontal,
	MoveDiagonal,
	Weight,
} from "lucide-react"

interface QuoteFormProps {
	onSubmit: (
		originZip: string,
		destinationZip: string,
		length: string,
		width: string,
		height: string,
		weight: string
	) => void
	isLoading: boolean
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ onSubmit, isLoading }) => {
	const [originZip, setOriginZip] = useState("")
	const [destinationZip, setDestinationZip] = useState("")
	const [length, setLength] = useState("")
	const [width, setWidth] = useState("")
	const [height, setHeight] = useState("")
	const [weight, setWeight] = useState("")

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (originZip && destinationZip) {
			onSubmit(originZip, destinationZip, length, width, height, weight)
		}
	}

	const formatZipCode = (value: string) => {
		const numeric = value.replace(/\D/g, "").slice(0, 5)
		return numeric
	}

	return (
		<div className="relative">
			{/* Background decoration */}
			<div className="absolute -inset-4 premium-gradient rounded-3xl opacity-20 blur-xl"></div>

			<div className="relative glass-effect rounded-3xl p-10 w-full max-w-4xl mx-auto premium-shadow-lg">
				<div className="text-center mb-10">
					<div className="flex items-center justify-center mb-6">
						<div className="text-left">
							<h2 className="text-4xl font-bold premium-gradient-text mb-2">
								Cotiza tu envío
							</h2>
						</div>
					</div>
					<p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
						Compara las mejores opciones premium y disfruta de un servicio excepcional
						con seguimiento en tiempo real y soporte personalizado.
					</p>
				</div>

				<form onSubmit={handleSubmit} className="space-y-8">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
						{/* Origin ZIP Code */}
						<div className="space-y-3">
							<label
								htmlFor="origin"
								className="block text-sm font-bold text-gray-800 uppercase tracking-wide"
							>
								Código Postal de Origen
							</label>
							<div className="relative group">
								<div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
									<MapPin className="h-6 w-6 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" />
								</div>
								<input
									id="origin"
									type="text"
									value={originZip}
									onChange={e => setOriginZip(formatZipCode(e.target.value))}
									className="block w-full pl-14 pr-5 py-5 border-2 border-gray-200 rounded-2xl leading-5 bg-white/90 backdrop-blur-sm placeholder-gray-500 focus-ring transition-all duration-300 text-lg font-semibold text-gray-900 hover:border-blue-300"
									placeholder="01000"
									required
									maxLength={5}
								/>
								<div className="absolute inset-0 rounded-2xl bg-linear-to-r from-blue-500/10 to-blue-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
							</div>
						</div>

						{/* Destination ZIP Code */}
						<div className="space-y-3">
							<label
								htmlFor="destination"
								className="block text-sm font-bold text-gray-800 uppercase tracking-wide"
							>
								Código Postal de Destino
							</label>
							<div className="relative group">
								<div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
									<MapPin className="h-6 w-6 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" />
								</div>
								<input
									id="destination"
									type="text"
									value={destinationZip}
									onChange={e => setDestinationZip(formatZipCode(e.target.value))}
									className="block w-full pl-14 pr-5 py-5 border-2 border-gray-200 rounded-2xl leading-5 bg-white/90 backdrop-blur-sm placeholder-gray-500 focus-ring transition-all duration-300 text-lg font-semibold text-gray-900 hover:border-blue-300"
									placeholder="54000"
									required
									maxLength={5}
								/>
								<div className="absolute inset-0 rounded-2xl bg-linear-to-r from-blue-500/10 to-blue-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
							</div>
						</div>

						{/* Package dimensions */}
						<div className="space-y-3  col-span-2">
							<label
								htmlFor="destination"
								className="block text-sm font-bold text-gray-800 uppercase tracking-wide"
							>
								Dimensiones del Paquete (cm)
							</label>
							<div className="flex space-x-4">
								<div className="relative group">
									<div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
										<MoveHorizontal className="h-6 w-6 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" />
									</div>
									<input
										id="length"
										type="number"
										min={1}
										value={length}
										onChange={e => setLength(e.target.value)}
										className="block w-full pl-14 pr-5 py-5 border-2 border-gray-200 rounded-2xl leading-5 bg-white/90 backdrop-blur-sm placeholder-gray-500 focus-ring transition-all duration-300 text-lg font-semibold text-gray-900 hover:border-blue-300"
										placeholder="Largo"
										required
										maxLength={3}
									/>
									<div className="absolute inset-0 rounded-2xl bg-linear-to-r from-blue-500/10 to-blue-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
								</div>
								<div className="relative group">
									<div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
										<MoveDiagonal className="h-6 w-6 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" />
									</div>
									<input
										id="width"
										type="number"
										min={1}
										value={width}
										onChange={e => setWidth(e.target.value)}
										className="block w-full pl-14 pr-5 py-5 border-2 border-gray-200 rounded-2xl leading-5 bg-white/90 backdrop-blur-sm placeholder-gray-500 focus-ring transition-all duration-300 text-lg font-semibold text-gray-900 hover:border-blue-300"
										placeholder="Ancho"
										required
										maxLength={3}
									/>
									<div className="absolute inset-0 rounded-2xl bg-linear-to-r from-blue-500/10 to-blue-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
								</div>
								<div className="relative group">
									<div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
										<MoveVertical className="h-6 w-6 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" />
									</div>
									<input
										id="height"
										type="number"
										min={1}
										value={height}
										onChange={e => setHeight(e.target.value)}
										className="block w-full pl-14 pr-5 py-5 border-2 border-gray-200 rounded-2xl leading-5 bg-white/90 backdrop-blur-sm placeholder-gray-500 focus-ring transition-all duration-300 text-lg font-semibold text-gray-900 hover:border-purple-300"
										placeholder="Altura"
										required
										maxLength={3}
									/>
									<div className="absolute inset-0 rounded-2xl bg-linear-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
								</div>
							</div>
						</div>

						{/* Package weight */}
						<div className="space-y-3 col-span-2">
							<label
								htmlFor="destination"
								className="block text-sm font-bold text-gray-800 uppercase tracking-wide"
							>
								Peso del Paquete (kg)
							</label>
							<div className="flex space-x-4">
								<div className="relative group w-full ">
									<div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
										<Weight className="h-6 w-6 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" />
									</div>
									<input
										id="weight"
										type="number"
										min={1}
										value={weight}
										onChange={e => setWeight(e.target.value)}
										className="block w-full pl-14 pr-5 py-5 border-2 border-gray-200 rounded-2xl leading-5 bg-white/90 backdrop-blur-sm placeholder-gray-500 focus-ring transition-all duration-300 text-lg font-semibold text-gray-900 hover:border-blue-300"
										placeholder="Peso"
										required
										maxLength={3}
									/>
									<div className="absolute inset-0 rounded-2xl bg-linear-to-r from-blue-500/10 to-blue-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
								</div>
							</div>
						</div>
					</div>

					{/* Submit Button */}
					<div className="pt-4">
						<button
							type="submit"
							disabled={
								isLoading ||
								!originZip ||
								!destinationZip ||
								!length ||
								!width ||
								!height ||
								!weight
							}
							className="w-full group relative overflow-hidden premium-gradient text-white py-6 px-8 rounded-2xl font-bold text-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 premium-shadow-lg hover:premium-shadow-lg"
						>
							<div className="absolute inset-0 shimmer group-hover:opacity-100 opacity-0 transition-opacity duration-300"></div>
							<div className="relative flex justify-center items-center">
								{isLoading ? (
									<>
										<Loader2 className="animate-spin -ml-1 mr-4 h-6 w-6" />
										<span>Procesando Cotización Premium...</span>
									</>
								) : (
									<>
										<Search className="h-6 w-6 mr-3" />
										<span>Obtener Cotización Premium</span>
									</>
								)}
							</div>
						</button>
					</div>
				</form>

				{/* Premium features */}
				<div className="mt-8 pt-8 border-t border-gray-200">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
						<div className="flex items-center justify-center space-x-2 text-gray-600">
							<div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
							<span className="text-sm font-medium">Seguimiento en Tiempo Real</span>
						</div>
						<div className="flex items-center justify-center space-x-2 text-gray-600">
							<div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
							<span className="text-sm font-medium">Seguro Premium Incluido</span>
						</div>
						<div className="flex items-center justify-center space-x-2 text-gray-600">
							<div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
							<span className="text-sm font-medium">Soporte 24/7</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
