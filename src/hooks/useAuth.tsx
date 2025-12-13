import { useState, useEffect } from "react"
import { User } from "../types"

export const useAuth = () => {
	const [user, setUser] = useState<User | null>(null)
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		// Check for existing session in localStorage
		const savedUser = localStorage.getItem("shipping-user")
		if (savedUser) {
			try {
				setUser(JSON.parse(savedUser))
			} catch (error) {
				console.error("Error parsing saved user:", error)
				localStorage.removeItem("shipping-user")
			}
		}
		setIsLoading(false)
	}, [])

	const login = async (
		email: string,
		password: string
	): Promise<{ success: boolean; error?: string }> => {
		setIsLoading(true)

		// Simulate API call
		await new Promise(resolve => setTimeout(resolve, 1000))

		// Mock authentication - accept any email/password combination
		if (email && password) {
			const mockUser: User = {
				id: "1",
				name: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
				email: email,
			}

			setUser(mockUser)
			localStorage.setItem("shipping-user", JSON.stringify(mockUser))
			setIsLoading(false)
			return { success: true }
		}

		setIsLoading(false)
		return { success: false, error: "Credenciales inválidas" }
	}

	const logout = () => {
		setUser(null)
		localStorage.removeItem("shipping-user")
	}

	const getInitials = (name: string): string => {
		return name
			.split(" ")
			.map(word => word.charAt(0))
			.join("")
			.toUpperCase()
			.slice(0, 2)
	}

	return {
		user,
		isLoading,
		login,
		logout,
		getInitials,
		isAuthenticated: !!user,
	}
}
