import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react"
import { Crown } from "lucide-react"

export const Header = () => {
	return (
		<header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/20">
			<div className="max-w-7xl mx-auto px-6 lg:px-8">
				<div className="flex justify-between items-center h-20">
					{/* Logo */}
					<div className="flex items-center">
						<div className="shrink-0 flex items-center group">
							<div className="relative">
								<div className="w-12 h-12 premium-gradient rounded-xl flex items-center justify-center mr-4 transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
									<Crown className="w-7 h-7 text-white" />
								</div>
							</div>
							<div>
								<h1 className="text-2xl font-bold premium-gradient-text">
									Royal Ship
								</h1>
								<p className="text-xs text-gray-500 font-medium tracking-wide">
									El reino de los envíos
								</p>
							</div>
						</div>
					</div>

					{/* Authentication Section */}
					<div className="flex items-center space-x-6">
						<SignedOut>
							<SignInButton />
						</SignedOut>
						<SignedIn>
							<UserButton />
						</SignedIn>
						{/* {isAuthenticated && user ? (
							<>
								<div className="flex items-center space-x-4">
									<div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 premium-shadow">
										<div className="relative">
											<div className="w-10 h-10 premium-gradient rounded-full flex items-center justify-center ring-2 ring-white/50">
												<span className="text-white text-sm font-bold">
													{getInitials(user.name)}
												</span>
											</div>
											<div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
										</div>
										<div>
											<span className="text-gray-800 font-semibold text-sm">
												{user.name}
											</span>
											<p className="text-xs text-gray-500">Premium Member</p>
										</div>
									</div>

									<button
										onClick={logout}
										className="group relative p-3 rounded-full bg-white/80 backdrop-blur-sm hover:bg-red-50 transition-all duration-300 premium-shadow hover:premium-shadow-lg"
										title="Cerrar sesión"
									>
										<LogOut className="h-5 w-5 text-gray-600 group-hover:text-red-600 transition-colors duration-300" />
									</button>
								</div>
							</>
						) : (
							<button
								onClick={onLoginClick}
								className="group relative overflow-hidden px-8 py-3 premium-gradient rounded-full text-white font-semibold transition-all duration-300 hover:scale-105 premium-shadow hover:premium-shadow-lg"
							>
								<div className="absolute inset-0 shimmer"></div>
								<div className="relative flex items-center space-x-2">
									<User className="h-5 w-5" />
									<span>Acceso Premium</span>
								</div>
							</button>
						)} */}
					</div>
				</div>
			</div>
		</header>
	)
}
