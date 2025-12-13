import React from "react"
import { Loader2, Sparkles, TrendingUp, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react"
import { ShippingQuote } from "../types"
import { QuoteCard } from "./QuoteCard"

type SortOption = "relevance-desc" | "relevance-asc" | "price-asc" | "price-desc"

interface QuoteResultsProps {
	quotes: ShippingQuote[]
	isLoading: boolean
	hasSearched: boolean
}

export const QuoteResults: React.FC<QuoteResultsProps> = ({ quotes, isLoading, hasSearched }) => {
	const [sortBy, setSortBy] = React.useState<SortOption>("relevance-desc")

	if (!hasSearched && quotes.length === 0) {
		return null
	}

	const getSortedQuotes = () => {
		const quotesWithRelevance = quotes.map(quote => ({
			...quote,
			relevanceScore: Math.random() * 100, // Mock relevance score
		}))

		switch (sortBy) {
			case "price-asc":
				return quotesWithRelevance.sort((a, b) => a.finalPrice - b.finalPrice)
			case "price-desc":
				return quotesWithRelevance.sort((a, b) => b.finalPrice - a.finalPrice)
		}
	}

	const sortedQuotes = getSortedQuotes()
	const bestPrice = sortedQuotes?.[0]?.finalPrice

	const sortOptions = [
		// { value: "relevance-desc", label: "Relevancia ↓", icon: ArrowDown },
		// { value: "relevance-asc", label: "Relevancia ↑", icon: ArrowUp },
		{ value: "price-asc", label: "Precio ↑", icon: ArrowUp },
		{ value: "price-desc", label: "Precio ↓", icon: ArrowDown },
	]

	return (
		<div className="w-full max-w-7xl mx-auto mt-16">
			<div className="text-center mb-12">
				<div className="flex items-center justify-center mb-6">
					<div className="w-12 h-12 premium-gradient rounded-2xl flex items-center justify-center mr-4">
						<TrendingUp className="h-6 w-6 text-white" />
					</div>
					<h3 className="text-4xl font-bold premium-gradient-text">
						Opciones Premium Disponibles
					</h3>
				</div>

				{quotes.length > 0 && (
					<div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-6 py-3 rounded-full border border-green-200 mb-4">
						<Sparkles className="h-5 w-5" />
						<span className="font-semibold">
							Mejor precio encontrado: ${bestPrice} MXN
						</span>
					</div>
				)}

				{isLoading && (
					<div className="flex items-center justify-center space-x-3 text-purple-600 mb-4">
						<Loader2 className="animate-spin h-6 w-6" />
						<span className="text-lg font-semibold">
							Consultando paqueterías premium...
						</span>
					</div>
				)}
			</div>

			{/* Sort Controls */}
			{quotes.length > 0 && (
				<div className="flex justify-center mb-12">
					<div className="glass-effect rounded-2xl p-2 premium-shadow">
						<div className="flex items-center space-x-2">
							<div className="flex items-center space-x-2 px-4 py-2">
								<ArrowUpDown className="h-5 w-5 text-gray-500" />
								<span className="text-sm font-semibold text-gray-700">
									Ordenar por:
								</span>
							</div>
							<div className="flex space-x-1">
								{sortOptions.map(option => {
									// const IconComponent = option.icon
									return (
										<button
											key={option.value}
											onClick={() => setSortBy(option.value as SortOption)}
											className={`group relative overflow-hidden px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
												sortBy === option.value
													? "premium-gradient text-white premium-shadow"
													: "text-gray-600 hover:text-gray-800 hover:bg-white/80"
											}`}
										>
											{sortBy === option.value && (
												<div className="absolute inset-0 shimmer"></div>
											)}
											<div className="relative flex items-center space-x-2">
												<span>{option.label}</span>
											</div>
										</button>
									)
								})}
							</div>
						</div>
					</div>
				</div>
			)}

			<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
				{quotes.map((quote, index) => (
					<QuoteCard
						key={quote.id}
						quote={quote}
						isNew={index === quotes.length - 1 && isLoading}
					/>
				))}

				{isLoading && quotes.length < 5 && (
					<>
						{Array.from({ length: Math.min(3, 5 - quotes.length) }).map((_, index) => (
							<div
								key={`loading-${index}`}
								className="bg-white rounded-3xl premium-shadow-lg border border-gray-100 p-8 animate-pulse"
							>
								<div className="flex items-start justify-between mb-6">
									<div className="flex items-center space-x-4">
										<div className="w-16 h-16 bg-gray-200 rounded-2xl shimmer" />
										<div>
											<div className="h-6 bg-gray-200 rounded-lg w-24 mb-2 shimmer" />
											<div className="h-4 bg-gray-200 rounded w-20 shimmer" />
										</div>
									</div>
									<div className="text-right">
										<div className="h-8 bg-gray-200 rounded-lg w-20 mb-1 shimmer" />
										<div className="h-4 bg-gray-200 rounded w-12 shimmer" />
									</div>
								</div>
								<div className="space-y-4 mb-6">
									<div className="flex items-center justify-between">
										<div className="h-4 bg-gray-200 rounded w-28 shimmer" />
										<div className="h-4 bg-gray-200 rounded w-32 shimmer" />
									</div>
								</div>
								<div className="h-12 bg-gray-200 rounded-2xl shimmer" />
							</div>
						))}
					</>
				)}
			</div>

			{!isLoading && quotes.length === 0 && hasSearched && (
				<div className="text-center py-16">
					<div className="w-24 h-24 premium-gradient rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
						<Sparkles className="h-12 w-12 text-white" />
					</div>
					<h4 className="text-2xl font-bold text-gray-900 mb-4">
						No se encontraron opciones premium
					</h4>
					<p className="text-gray-600 text-lg max-w-md mx-auto leading-relaxed">
						Verifica que los códigos postales sean correctos y vuelve a intentar.
						Nuestro equipo está trabajando para expandir la cobertura.
					</p>
				</div>
			)}
		</div>
	)
}
