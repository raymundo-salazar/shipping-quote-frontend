import { ShippingQuote, QuoteRequest } from "../types"

const carriers = [
	{ name: "FedEx", logo: "📦" },
	{ name: "DHL", logo: "🚚" },
	{ name: "UPS", logo: "📮" },
	{ name: "Estafeta", logo: "🚛" },
	{ name: "Paquetexpress", logo: "📫" },
]

const services = ["Express", "Standard", "Económico", "Next Day", "2-Day"]

const generateMockQuote = (carrier: any, index: number): ShippingQuote => {
	const service = services[Math.floor(Math.random() * services.length)]
	const basePrice = 150 + Math.random() * 300
	const deliveryDays = Math.floor(Math.random() * 7) + 1

	return {
		id: `${carrier.name}-${index}`,
		provider: carrier.name,
		service,
		finalPrice: Math.round(basePrice),
		deliveryDays: deliveryDays === 1 ? "1 día" : `${deliveryDays} días`,
		logo: carrier.logo,
	}
}

export const getShippingQuotes = async (_: QuoteRequest): Promise<ShippingQuote[]> => {
	// Simulate different response times for each carrier
	const quotes: ShippingQuote[] = []

	for (let i = 0; i < carriers.length; i++) {
		const carrier = carriers[i]
		const delay = Math.random() * 3000 + 500 // 500ms to 3.5s delay

		setTimeout(() => {
			// This would normally trigger a callback, but for demo we'll use the generator directly
		}, delay)

		quotes.push(generateMockQuote(carrier, i))
	}

	return quotes
}

export const getQuoteWithDelay = (
	carrier: any,
	index: number,
	delay: number
): Promise<ShippingQuote> => {
	return new Promise(resolve => {
		setTimeout(() => {
			resolve(generateMockQuote(carrier, index))
		}, delay)
	})
}

const getActiveShippingProviders = ({ token }: { token: string | null }) => {
	const headers: any = {
		"Content-Type": "application/json",
	}
	if (token) headers.Authorization = `Bearer ${token}`

	return fetch(`${import.meta.env.VITE_API_ENDPOINT}/shipping-providers`, {
		method: "GET",
		headers,
	})
		.then(res => res.json())
		.then(response => response.data.items.filter((provider: any) => provider.active))
}

const getQuote = ({
	token,
	providerId,
	request,
}: {
	token: string | null
	providerId: string
	request: QuoteRequest
}) => {
	const headers: any = {
		"Content-Type": "application/json",
	}
	if (token) headers.Authorization = `Bearer ${token}`
	return fetch(`${import.meta.env.VITE_API_ENDPOINT}/quotes`, {
		method: "POST",
		headers,
		body: JSON.stringify({
			providerId,
			originZipCode: request.originZipCode,
			destinationZipCode: request.destinationZipCode,
			packageDimensions: {
				length: Number(request.length),
				width: Number(request.width),
				height: Number(request.height),
				weight: Number(request.weight),
			},
		}),
	})
		.then(res => res.json())
		.then(response => response.quotes)
}

// Function to get quotes one by one with realistic delays
export const getQuotesProgressively = async (
	request: QuoteRequest,
	token: string | null,
	onQuoteReceived: (quote: ShippingQuote[]) => void
): Promise<void> => {
	const providers = await getActiveShippingProviders({ token })

	// Make fetchin asynchronous calls for each provider using all providers and getQuote
	const promises = providers.map((provider: any) => {
		getQuote({ token, providerId: provider.id, request }).then((quote: ShippingQuote[]) => {
			onQuoteReceived(quote)
		})
	})

	await Promise.all(promises)
}
