export interface User {
	id: string
	name: string
	email: string
}

export interface ShippingQuote {
	id: string
	provider: string
	service: string
	finalPrice: number
	deliveryDays: string
	logo: string
	error?: string
}

export interface QuoteRequest {
	originZipCode: string
	destinationZipCode: string
	length: string
	width: string
	height: string
	weight: string
}
