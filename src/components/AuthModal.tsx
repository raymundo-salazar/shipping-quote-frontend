import React, { useState } from "react"
import { X, Mail, Lock, Loader2, Shield, Star, Crown } from "lucide-react"
import { useAuth } from "../hooks/useAuth"

interface AuthModalProps {
	isOpen: boolean
	onClose: () => void
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
	const [isLogin, setIsLogin] = useState(true)
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [error, setError] = useState("")
	const { login, isLoading } = useAuth()

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setError("")

		if (isLogin) {
			const result = await login(email, password)
			if (result.success) {
				onClose()
				setEmail("")
				setPassword("")
			} else {
				setError(result.error || "Error al iniciar sesión")
			}
		}
	}

	const resetForm = () => {
		setEmail("")
		setPassword("")
		setError("")
	}

	const handleTabChange = (loginTab: boolean) => {
		setIsLogin(loginTab)
		resetForm()
	}

	if (!isOpen) return null

	return (
		<div className="fixed inset-0 z-50 overflow-y-auto">
			<div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
				<div
					className="fixed inset-0 transition-opacity bg-black/60 backdrop-blur-sm"
					onClick={onClose}
				/>

				<div className="inline-block w-full max-w-md p-0 my-8 overflow-hidden text-left align-middle transition-all transform glass-effect premium-shadow-lg rounded-3xl">
					{/* Header with gradient */}
					<div className="premium-gradient p-8 text-center relative overflow-hidden">
						<div className="absolute inset-0 shimmer"></div>
						<button
							onClick={onClose}
							className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors p-2 rounded-full hover:bg-white/20"
						>
							<X className="h-5 w-5" />
						</button>

						<div className="relative">
							<div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
								<Crown className="h-8 w-8 text-white" />
							</div>
							<h3 className="text-2xl font-bold text-white mb-2">Acceso Premium</h3>
							<p className="text-white/90 text-sm">
								Únete a la experiencia de envíos de lujo
							</p>
						</div>
					</div>

					<div className="p-8">
						{/* Tabs */}
						<div className="flex mb-8 bg-gray-50 rounded-2xl p-1">
							<button
								onClick={() => handleTabChange(true)}
								className={`flex-1 py-3 px-4 text-sm font-semibold rounded-xl transition-all duration-300 ${
									isLogin
										? "bg-white premium-gradient-text premium-shadow"
										: "text-gray-500 hover:text-gray-700"
								}`}
							>
								Iniciar Sesión
							</button>
							<button
								onClick={() => handleTabChange(false)}
								className={`flex-1 py-3 px-4 text-sm font-semibold rounded-xl transition-all duration-300 ${
									!isLogin
										? "bg-white premium-gradient-text premium-shadow"
										: "text-gray-500 hover:text-gray-700"
								}`}
							>
								Registro
							</button>
						</div>

						{isLogin ? (
							// Login Form
							<form onSubmit={handleSubmit} className="space-y-6">
								<div>
									<label
										htmlFor="email"
										className="block text-sm font-semibold text-gray-700 mb-2"
									>
										Correo Electrónico
									</label>
									<div className="relative">
										<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
											<Mail className="h-5 w-5 text-gray-400" />
										</div>
										<input
											id="email"
											type="email"
											value={email}
											onChange={e => setEmail(e.target.value)}
											className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl leading-5 bg-white/80 backdrop-blur-sm placeholder-gray-500 focus-ring transition-all duration-300 text-gray-900 font-medium"
											placeholder="premium@shipLux.com"
											required
										/>
									</div>
								</div>

								<div>
									<label
										htmlFor="password"
										className="block text-sm font-semibold text-gray-700 mb-2"
									>
										Contraseña
									</label>
									<div className="relative">
										<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
											<Lock className="h-5 w-5 text-gray-400" />
										</div>
										<input
											id="password"
											type="password"
											value={password}
											onChange={e => setPassword(e.target.value)}
											className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl leading-5 bg-white/80 backdrop-blur-sm placeholder-gray-500 focus-ring transition-all duration-300 text-gray-900 font-medium"
											placeholder="••••••••••••"
											required
										/>
									</div>
								</div>

								{error && (
									<div className="text-red-600 text-sm bg-red-50 p-4 rounded-2xl border border-red-200">
										{error}
									</div>
								)}

								<button
									type="submit"
									disabled={isLoading}
									className="w-full premium-gradient text-white py-4 px-6 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 premium-shadow hover:premium-shadow-lg relative overflow-hidden group"
								>
									<div className="absolute inset-0 shimmer group-hover:opacity-100 opacity-0 transition-opacity duration-300"></div>
									<div className="relative flex justify-center items-center">
										{isLoading ? (
											<>
												<Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5" />
												Verificando...
											</>
										) : (
											<>
												<Shield className="h-5 w-5 mr-2" />
												Acceder
											</>
										)}
									</div>
								</button>
							</form>
						) : (
							// Registration Message
							<div className="text-center py-8">
								<div className="w-20 h-20 premium-gradient rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
									<Star className="h-10 w-10 text-white" />
								</div>
								<h4 className="text-xl font-bold text-gray-900 mb-3">
									Membresía Exclusiva
								</h4>
								<p className="text-gray-600 mb-8 leading-relaxed">
									Nuestro servicio premium está disponible únicamente por
									invitación. Contacta a nuestros asesores especializados para
									acceder.
								</p>
								<div className="space-y-4">
									<div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-2xl border border-purple-100">
										<div className="flex items-center justify-center space-x-3 text-sm text-gray-700">
											<div className="w-2 h-2 bg-purple-500 rounded-full"></div>
											<span className="font-medium">
												📞 +52 (55) 1234-5678
											</span>
										</div>
									</div>
									<div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-2xl border border-blue-100">
										<div className="flex items-center justify-center space-x-3 text-sm text-gray-700">
											<div className="w-2 h-2 bg-blue-500 rounded-full"></div>
											<span className="font-medium">
												📧 premium@shiplux.com
											</span>
										</div>
									</div>
									<div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-2xl border border-green-100">
										<div className="flex items-center justify-center space-x-3 text-sm text-gray-700">
											<div className="w-2 h-2 bg-green-500 rounded-full"></div>
											<span className="font-medium">💬 WhatsApp Premium</span>
										</div>
									</div>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}
