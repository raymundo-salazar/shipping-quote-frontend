import React from "react"
import { Truck, X } from "lucide-react"
import { ShippingQuote } from "../types"

interface QuoteCardProps {
	quote: ShippingQuote
	isNew?: boolean
}

export const QuoteCard: React.FC<QuoteCardProps> = ({ quote, isNew = false }) => {
	return (
		<div
			className={`group relative overflow-hidden bg-white rounded-3xl premium-shadow-lg border border-gray-100 transition-all duration-500 hover:scale-105 hover:premium-shadow-lg ${
				isNew ? "animate-bounce-in" : "animate-fade-in"
			}`}
		>
			{/* Gradient overlay */}
			<div className="absolute inset-0 bg-linear-to-br from-transparent via-transparent to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

			<div className="relative p-8 h-full">
				<div className="flex items-start justify-between mb-6">
					<div className="flex items-center space-x-4">
						<div className="relative">
							<div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
								<img
									src={`/providers/${quote.provider.toLowerCase()}.png`}
									alt={quote.provider}
									className="w-16 h-16 rounded-full"
								/>
							</div>
						</div>
						<div>
							<h3 className="text-xl font-bold text-gray-900 mb-1">
								{quote.provider}
							</h3>
							<p className="text-sm text-gray-600 font-medium">{quote.service}</p>
						</div>
					</div>

					{!quote.error && (
						<div className="text-right">
							<p className="text-3xl font-bold premium-gradient-text mb-1">
								${quote.finalPrice}
							</p>
							<p className="text-sm text-gray-500 font-medium">MXN</p>
						</div>
					)}
				</div>

				{quote.error && (
					<div className="space-y-4 pt-4">
						<div className="flex items-center justify-center text-center text-sm ">
							<div className="flex flex-col items-center space-x-2 text-red-600">
								<X className="h-8 w-8" />
								<span className="font-medium">Error al obtener la cotización</span>
							</div>
						</div>
					</div>
				)}

				{!quote.error && (
					<div className="space-y-4 mb-6">
						<div className="flex items-center justify-between text-sm">
							<div className="flex items-center space-x-2 text-gray-600">
								<Truck className="h-4 w-4" />
								<span className="font-medium">Rastreo Premium</span>
							</div>
						</div>
					</div>
				)}

				{!quote.error && (
					<button className="w-full group relative overflow-hidden premium-gradient text-white py-4 px-6 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 premium-shadow">
						<div className="absolute inset-0 shimmer group-hover:opacity-100 opacity-0 transition-opacity duration-300"></div>
						<div className="relative flex items-center justify-center space-x-2">
							<span>Seleccionar</span>
						</div>
					</button>
				)}
			</div>
		</div>
	)
}
