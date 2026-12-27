import { useEffect, useState } from "react";

type AuthMode = "login" | "signup";
type ToastType = "success" | "error" | "info";

interface ToastState {
	id: number;
	message: string;
	type: ToastType;
}

const STORAGE_KEY_REMEMBER = "ht_apple_remember_user";

function GoogleIcon() {
	return (
		<svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
			<path
				fill="currentColor"
				d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.44-1.69 4.22-5.27 4.22-3.17 0-5.76-2.62-5.76-5.85s2.59-5.85 5.76-5.85c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.78 4.02 14.68 3 12.17 3 7.1 3 3 7.12 3 12.2s4.1 9.2 9.17 9.2c5.3 0 8.81-3.73 8.81-8.98 0-.6-.06-1.06-.15-1.32Z"
			/>
		</svg>
	);
}

function AppleIcon() {
	return (
		<svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
			<path
				fill="currentColor"
				d="M16.36 12.7c.02 2.26 1.98 3.01 2 3.02-.02.06-.31 1.08-1.04 2.13-.63.92-1.28 1.83-2.31 1.85-1.01.02-1.34-.6-2.49-.6-1.15 0-1.51.58-2.47.62-1 .04-1.76-1-2.39-1.91-1.3-1.88-2.3-5.31-.96-7.63.66-1.15 1.85-1.88 3.14-1.9.98-.02 1.91.66 2.51.66.6 0 1.72-.82 2.9-.7.49.02 1.88.2 2.77 1.51-.07.04-1.65.96-1.66 2.95ZM14.5 6.84c.53-.64.89-1.53.79-2.42-.76.03-1.69.51-2.23 1.15-.49.57-.92 1.48-.81 2.35.85.07 1.72-.43 2.25-1.08Z"
			/>
		</svg>
	);
}

function EyeIcon({ open }: { open: boolean }) {
	if (open) {
		return (
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				className="h-4.5 w-4.5"
				aria-hidden="true"
			>
				<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
				<circle cx="12" cy="12" r="3" />
			</svg>
		);
	}
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			className="h-4.5 w-4.5"
			aria-hidden="true"
		>
			<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
			<path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
			<path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
			<path d="m2 2 20 20" />
		</svg>
	);
}

function RibbonBackdrop() {
	return (
		<svg
			viewBox="0 0 1000 620"
			preserveAspectRatio="xMidYMid slice"
			className="pointer-events-none absolute inset-0 h-full w-full"
			aria-hidden="true"
		>
			<defs>
				<linearGradient id="bgRoyal" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stopColor="#083576" />
					<stop offset="48%" stopColor="#1b54b8" />
					<stop offset="86%" stopColor="#56ccf2" />
					<stop offset="100%" stopColor="#8ce4ff" />
				</linearGradient>
				<linearGradient id="ribOrange" x1="0%" y1="100%" x2="100%" y2="0%">
					<stop offset="0%" stopColor="#ff4d2e" />
					<stop offset="52%" stopColor="#ff8a2a" />
					<stop offset="100%" stopColor="#ffd166" />
				</linearGradient>
				<linearGradient id="ribPink" x1="0%" y1="100%" x2="100%" y2="0%">
					<stop offset="0%" stopColor="#7c3aed" />
					<stop offset="48%" stopColor="#db2777" />
					<stop offset="100%" stopColor="#fb7185" />
				</linearGradient>
				<linearGradient id="ribViolet" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stopColor="#a855f7" />
					<stop offset="55%" stopColor="#6366f1" />
					<stop offset="100%" stopColor="#38bdf8" />
				</linearGradient>
				<linearGradient id="ribGold" x1="0%" y1="100%" x2="90%" y2="0%">
					<stop offset="0%" stopColor="#fb923c" />
					<stop offset="60%" stopColor="#fde68a" />
					<stop offset="100%" stopColor="#fff7ed" />
				</linearGradient>
				<linearGradient id="ribCyan" x1="0%" y1="100%" x2="100%" y2="0%">
					<stop offset="0%" stopColor="#0ea5e9" />
					<stop offset="100%" stopColor="#a5f3fc" />
				</linearGradient>
			</defs>

			<rect width="1000" height="620" fill="url(#bgRoyal)" />

			{/* Sweeping vibrant ribbons from bottom-left curving to top-right */}
			<path
				d="M 190 650 C 420 560, 560 360, 620 -30 L 1040 -30 C 980 300, 740 580, 310 650 Z"
				fill="url(#ribPink)"
				opacity="0.92"
			/>
			<path
				d="M 140 650 C 370 570, 520 350, 575 -30 L 665 -30 C 605 370, 445 585, 225 650 Z"
				fill="url(#ribOrange)"
			/>
			<path
				d="M 270 650 C 510 560, 650 320, 720 -30 L 820 -30 C 755 340, 610 575, 360 650 Z"
				fill="url(#ribGold)"
				opacity="0.88"
			/>
			<path
				d="M 355 650 C 600 540, 745 310, 815 -30 L 905 -30 C 835 330, 690 565, 455 650 Z"
				fill="url(#ribCyan)"
				opacity="0.9"
			/>
			<path
				d="M 445 650 C 695 545, 835 305, 920 -30 L 1030 -30 C 960 330, 800 585, 550 650 Z"
				fill="url(#ribPink)"
				opacity="0.72"
			/>
			<path
				d="M 215 650 C 460 545, 620 430, 995 450 L 995 650 Z"
				fill="url(#ribViolet)"
				opacity="0.55"
			/>
			{/* Crisp thin accent strands near bottom-left */}
			<path
				d="M 175 635 C 400 575, 570 430, 680 -20"
				fill="none"
				stroke="#ff3d68"
				strokeWidth="12"
				opacity="0.9"
			/>
			<path
				d="M 160 645 C 390 590, 560 460, 710 -20"
				fill="none"
				stroke="#6d28d9"
				strokeWidth="10"
				opacity="0.85"
			/>
			<path
				d="M 240 650 C 470 590, 660 465, 860 15"
				fill="none"
				stroke="#38bdf8"
				strokeWidth="14"
				opacity="0.85"
			/>
			<path
				d="M 885 -20 C 930 140, 965 300, 1015 410 L 1015 -20 Z"
				fill="#ff7b93"
				opacity="0.7"
			/>
		</svg>
	);
}

function SkyBrandLeftShape() {
	return (
		<svg
			viewBox="0 0 460 620"
			preserveAspectRatio="none"
			className="pointer-events-none absolute inset-0 h-full w-full"
			aria-hidden="true"
		>
			<defs>
				<linearGradient id="skyBase" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stopColor="#9be7ff" />
					<stop offset="52%" stopColor="#77d6fb" />
					<stop offset="100%" stopColor="#6ec2f7" />
				</linearGradient>
				<linearGradient id="skyInner" x1="0%" y1="0%" x2="80%" y2="100%">
					<stop offset="0%" stopColor="#d2f4ff" stopOpacity="0.85" />
					<stop offset="100%" stopColor="#89dcfb" stopOpacity="0.45" />
				</linearGradient>
			</defs>
			{/* Main curved sky-blue panel */}
			<path
				d="M 0 0 L 348 0 C 430 175, 430 445, 342 620 L 0 620 Z"
				fill="url(#skyBase)"
			/>
			{/* Layered soft translucent arc */}
			<path
				d="M 0 0 L 210 0 C 315 180, 325 430, 200 620 L 0 620 Z"
				fill="url(#skyInner)"
			/>
			{/* Second inner highlight arc matching reference */}
			<path
				d="M 0 110 C 175 185, 225 415, 78 620 L 312 620 C 392 435, 392 185, 300 0 L 185 0 C 110 35, 45 72, 0 110 Z"
				fill="#b8eeff"
				opacity="0.32"
			/>
			{/* Crisp navy rim stroke along the outer edge */}
			<path
				d="M 348 0 C 430 175, 430 445, 342 620"
				fill="none"
				stroke="#0c3f84"
				strokeWidth="2.5"
				opacity="0.55"
			/>
		</svg>
	);
}

function MobileTopCurve() {
	return (
		<svg
			viewBox="0 0 420 190"
			preserveAspectRatio="none"
			className="pointer-events-none absolute inset-0 h-full w-full"
			aria-hidden="true"
		>
			<defs>
				<linearGradient id="mobSky" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stopColor="#9ee9ff" />
					<stop offset="100%" stopColor="#65c7f7" />
				</linearGradient>
			</defs>
			<path
				d="M 0 0 L 420 0 L 420 132 Q 210 198 0 132 Z"
				fill="url(#mobSky)"
			/>
			<path
				d="M 0 0 L 290 0 C 260 85, 130 140, 0 124 Z"
				fill="#dcf7ff"
				opacity="0.45"
			/>
			<path
				d="M 0 132 Q 210 198 420 132"
				fill="none"
				stroke="#0b3b7c"
				strokeWidth="2.5"
				opacity="0.35"
			/>
		</svg>
	);
}

export function AuthPage() {
	const [mode, setMode] = useState<AuthMode>("login");

	// Login state
	const [loginUser, setLoginUser] = useState("");
	const [loginPass, setLoginPass] = useState("");
	const [showLoginPass, setShowLoginPass] = useState(false);
	const [rememberMe, setRememberMe] = useState(false);

	// Sign up state
	const [signupUser, setSignupUser] = useState("");
	const [signupEmail, setSignupEmail] = useState("");
	const [signupPass, setSignupPass] = useState("");
	const [signupConfirm, setSignupConfirm] = useState("");
	const [showSignupPass, setShowSignupPass] = useState(false);
	const [showSignupConfirm, setShowSignupConfirm] = useState(false);
	const [agreeTerms, setAgreeTerms] = useState(false);

	// Forgot password modal
	const [showForgotModal, setShowForgotModal] = useState(false);
	const [forgotEmail, setForgotEmail] = useState("");

	// Toast notification
	const [toast, setToast] = useState<ToastState | null>(null);

	useEffect(() => {
		try {
			const saved = window.localStorage.getItem(STORAGE_KEY_REMEMBER);
			if (saved) {
				setLoginUser(saved);
				setRememberMe(true);
			}
		} catch {
			// Ignore storage errors
		}
	}, []);

	function notify(message: string, type: ToastType = "info") {
		const id = Date.now();
		setToast({ id, message, type });
		window.setTimeout(() => {
			setToast((curr) => (curr && curr.id === id ? null : curr));
		}, 3600);
	}

	function toggleMode(target?: AuthMode) {
		setMode((prev) => target ?? (prev === "login" ? "signup" : "login"));
	}

	function handleResetCurrentForm() {
		if (mode === "login") {
			setLoginUser("");
			setLoginPass("");
			setShowLoginPass(false);
			setRememberMe(false);
			try {
				window.localStorage.removeItem(STORAGE_KEY_REMEMBER);
			} catch {
				// Ignore
			}
		} else {
			setSignupUser("");
			setSignupEmail("");
			setSignupPass("");
			setSignupConfirm("");
			setShowSignupPass(false);
			setShowSignupConfirm(false);
			setAgreeTerms(false);
		}
		notify("Đã làm mới các trường nhập liệu.", "info");
	}

	function handleLoginSubmit(e: React.FormEvent) {
		e.preventDefault();
		const user = loginUser.trim();
		const pass = loginPass.trim();

		if (!user || !pass) {
			notify("Vui lòng nhập đầy đủ tên đăng nhập/email và mật khẩu.", "error");
			return;
		}
		if (pass.length < 6) {
			notify("Mật khẩu phải có ít nhất 6 ký tự.", "error");
			return;
		}

		try {
			if (rememberMe) {
				window.localStorage.setItem(STORAGE_KEY_REMEMBER, user);
			} else {
				window.localStorage.removeItem(STORAGE_KEY_REMEMBER);
			}
		} catch {
			// Ignore
		}

		notify(`Đăng nhập thành công! Chào mừng ${user} đến với Hưng Thịnh Apple.`, "success");
	}

	function handleSignupSubmit(e: React.FormEvent) {
		e.preventDefault();
		const user = signupUser.trim();
		const email = signupEmail.trim();
		const pass = signupPass.trim();
		const confirm = signupConfirm.trim();

		if (!user || !email || !pass || !confirm) {
			notify("Vui lòng điền đầy đủ thông tin đăng ký.", "error");
			return;
		}
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			notify("Địa chỉ email chưa đúng định dạng.", "error");
			return;
		}
		if (pass.length < 6) {
			notify("Mật khẩu cần tối thiểu 6 ký tự.", "error");
			return;
		}
		if (pass !== confirm) {
			notify("Xác nhận mật khẩu không trùng khớp.", "error");
			return;
		}
		if (!agreeTerms) {
			notify("Vui lòng đồng ý với Điều khoản sử dụng & Chính sách bảo mật.", "error");
			return;
		}

		notify(`Đăng ký thành công tài khoản "${user}"! Đang chuyển sang đăng nhập...`, "success");
		setLoginUser(email);
		setLoginPass("");
		window.setTimeout(() => setMode("login"), 900);
	}

	function handleForgotSubmit(e: React.FormEvent) {
		e.preventDefault();
		const email = forgotEmail.trim();
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!email || !emailRegex.test(email)) {
			notify("Vui lòng nhập email hợp lệ để nhận liên kết khôi phục.", "error");
			return;
		}
		setShowForgotModal(false);
		setForgotEmail("");
		notify(`Đã gửi hướng dẫn đặt lại mật khẩu tới ${email}.`, "success");
	}

	function handleSocialLogin(provider: "Google" | "Apple") {
		notify(`Đang kết nối đăng nhập bằng ${provider} cho Hưng Thịnh Apple...`, "info");
	}

	return (
		<div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
			{/* Toast Notification */}
			{toast && (
				<div
					role="status"
					aria-live="polite"
					className={`animate-toast fixed top-4 right-4 left-4 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-xl sm:left-auto sm:mx-0 ${
						toast.type === "success"
							? "border-emerald-200 bg-emerald-50/95 text-emerald-900"
							: toast.type === "error"
								? "border-rose-200 bg-rose-50/95 text-rose-900"
								: "border-sky-200 bg-sky-50/95 text-sky-900"
					}`}
				>
					<span
						className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
							toast.type === "success"
								? "bg-emerald-500"
								: toast.type === "error"
									? "bg-rose-500"
									: "bg-sky-500"
						}`}
						aria-hidden="true"
					>
						{toast.type === "success" ? "✓" : toast.type === "error" ? "!" : "i"}
					</span>
					<span className="flex-1 leading-snug">{toast.message}</span>
					<button
						type="button"
						onClick={() => setToast(null)}
						aria-label="Đóng thông báo"
						className="rounded-full p-1 opacity-60 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
					>
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
							<path d="M18 6 6 18M6 6l12 12" />
						</svg>
					</button>
				</div>
			)}

			{/* Main Auth Card */}
			<main className="relative mx-auto w-full max-w-[430px] overflow-hidden rounded-[28px] shadow-[0_28px_72px_-16px_rgba(12,35,64,0.34),0_12px_28px_-10px_rgba(249,115,22,0.22)] md:min-h-[600px] md:max-w-[1000px]">
				{/* Vibrant SVG Wave Backdrop */}
				<RibbonBackdrop />

				{/* Top-right reset/clear button inside card */}
				<button
					type="button"
					onClick={handleResetCurrentForm}
					title="Làm mới biểu mẫu"
					aria-label="Làm mới biểu mẫu"
					className="absolute top-4 right-4 z-30 flex h-8 w-8 items-center justify-center rounded-full text-white/90 transition hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
				>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.2"
						strokeLinecap="round"
						className="h-5 w-5"
						aria-hidden="true"
					>
						<path d="M18 6 6 18M6 6l12 12" />
					</svg>
				</button>

				{/* MOBILE TOP CURVED HEADER (< md) */}
				<header className="relative z-10 flex h-[176px] flex-col items-center justify-center px-6 pb-7 pt-5 md:hidden">
					<MobileTopCurve />
					<div className="relative z-10 flex flex-col items-center gap-2 text-center">
						<img
							src="/assets/ht-logo-transparent.png"
							alt="Logo Hưng Thịnh Apple"
							className="h-14 w-auto object-contain drop-shadow-[0_2px_6px_rgba(11,36,71,0.12)]"
						/>
						<span className="text-lg font-extrabold tracking-tight text-[#082447]">
							Hưng Thịnh Apple
						</span>
					</div>
				</header>

				{/* DESKTOP LEFT CURVED SKY-BLUE PANEL (>= md) */}
				<div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[46%] md:block">
					<SkyBrandLeftShape />
				</div>

				{/* CENTER FLOATING PURPLE ARROW BUTTON (Desktop on curve / Mobile on bottom curve peak) */}
				<button
					type="button"
					onClick={() => toggleMode()}
					aria-label={
						mode === "login"
							? "Chuyển sang giao diện đăng ký"
							: "Chuyển sang giao diện đăng nhập"
					}
					title={mode === "login" ? "Chuyển sang Đăng ký" : "Chuyển sang Đăng nhập"}
					className="group absolute left-1/2 top-[129px] z-30 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white/60 bg-gradient-to-br from-[#a855f7] via-[#7e22ce] to-[#ec4899] text-white shadow-[0_12px_28px_rgba(126,34,206,0.5)] transition-all duration-200 hover:scale-105 hover:shadow-[0_16px_34px_rgba(168,85,247,0.62)] active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 md:left-[40.9%] md:top-1/2 md:h-14 md:w-14 md:-translate-y-1/2"
				>
					{/* Mobile down/up chevron */}
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="3.2"
						strokeLinecap="round"
						strokeLinejoin="round"
						className={`h-6 w-6 transition-transform duration-300 md:hidden ${
							mode === "signup" ? "rotate-180" : "rotate-0"
						}`}
						aria-hidden="true"
					>
						<path d="m6 9 6 6 6-6" />
					</svg>
					{/* Desktop right/left chevron */}
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="3.2"
						strokeLinecap="round"
						strokeLinejoin="round"
						className={`hidden h-7 w-7 transition-transform duration-300 md:block ${
							mode === "signup" ? "rotate-180" : "rotate-0"
						}`}
						aria-hidden="true"
					>
						<path d="m9 18 6-6-6-6" />
					</svg>
				</button>

				{/* TWO-COLUMN CONTENT GRID */}
				<div className="relative z-20 grid min-h-[460px] grid-cols-1 md:min-h-[600px] md:grid-cols-12">
					{/* DESKTOP LEFT CONTENT (~40%) */}
					<section className="hidden flex-col justify-between p-10 pr-16 md:col-span-5 md:flex">
						{/* Brand Mark */}
						<div className="flex items-center gap-3">
							<img
								src="/assets/ht-logo-transparent.png"
								alt="Logo Hưng Thịnh Apple"
								className="h-12 w-auto shrink-0 object-contain"
							/>
							<div className="leading-tight">
								<p className="text-[17px] font-extrabold tracking-tight text-[#082447]">
									Hưng Thịnh
								</p>
								<p className="text-[13px] font-bold tracking-[0.14em] text-[#0c3f84] uppercase">
									Apple
								</p>
							</div>
						</div>

						{/* Dynamic Welcome Headline */}
						<div key={mode} className="animate-panel my-auto pr-4">
							<h1 className="text-[clamp(2rem,3.4vw,2.65rem)] font-extrabold leading-[1.12] tracking-tight text-[#082447] text-balance">
								{mode === "login" ? (
									<>
										Chào mừng
										<br />
										trở lại...
									</>
								) : (
									<>
										Tạo tài khoản
										<br />
										mới...
									</>
								)}
							</h1>
							<p className="mt-5 text-sm font-medium text-[#0c3264]">
								{mode === "login" ? (
									<>
										Chưa có tài khoản?{" "}
										<button
											type="button"
											onClick={() => toggleMode("signup")}
											className="font-bold text-[#072147] underline decoration-[#072147]/40 underline-offset-4 transition hover:text-[#6d28d9] hover:decoration-[#6d28d9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9]"
										>
											Đăng ký ngay
										</button>
									</>
								) : (
									<>
										Đã có tài khoản?{" "}
										<button
											type="button"
											onClick={() => toggleMode("login")}
											className="font-bold text-[#072147] underline decoration-[#072147]/40 underline-offset-4 transition hover:text-[#6d28d9] hover:decoration-[#6d28d9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9]"
										>
											Đăng nhập ngay
										</button>
									</>
								)}
							</p>
						</div>

						{/* Copyright */}
						<p className="text-xs font-medium text-[#0c3264]/80">
							© 2026 Hưng Thịnh Apple
						</p>
					</section>

					{/* RIGHT GLASSMORPHISM FORM COLUMN (~60%) */}
					<section className="flex items-center justify-center px-5 pb-7 pt-8 md:col-span-7 md:px-10 md:py-10 md:pl-10">
						<div className="w-full max-w-[440px] rounded-[24px] border border-white/55 bg-white/35 px-6 py-7 shadow-[0_22px_50px_rgba(12,35,64,0.18)] backdrop-blur-xl sm:px-8 sm:py-8">
							{mode === "login" ? (
								<form
									key="login-form"
									onSubmit={handleLoginSubmit}
									noValidate
									className="animate-panel flex flex-col gap-4"
								>
									<h2 className="mb-1 text-center text-[22px] font-bold tracking-tight text-[#08203e] sm:text-[24px]">
										Đăng nhập để tiếp tục
									</h2>

									{/* Username / Email Input */}
									<div className="relative">
										<span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
												className="h-4.5 w-4.5"
												aria-hidden="true"
											>
												<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
												<circle cx="12" cy="7" r="4" />
											</svg>
										</span>
										<input
											id="login-user"
											type="text"
											autoComplete="username"
											value={loginUser}
											onChange={(e) => setLoginUser(e.target.value)}
											placeholder="Tên đăng nhập hoặc Email"
											aria-label="Tên đăng nhập hoặc Email"
											className="glass-input h-12 w-full rounded-full pl-11 pr-5 text-sm font-medium text-slate-800 placeholder:text-slate-400"
										/>
									</div>

									{/* Password Input */}
									<div className="relative">
										<span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
												className="h-4.5 w-4.5"
												aria-hidden="true"
											>
												<rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
												<path d="M7 11V7a5 5 0 0 1 10 0v4" />
											</svg>
										</span>
										<input
											id="login-password"
											type={showLoginPass ? "text" : "password"}
											autoComplete="current-password"
											value={loginPass}
											onChange={(e) => setLoginPass(e.target.value)}
											placeholder="Mật khẩu"
											aria-label="Mật khẩu"
											className="glass-input h-12 w-full rounded-full pl-11 pr-12 text-sm font-medium text-slate-800 placeholder:text-slate-400"
										/>
										<button
											type="button"
											onClick={() => setShowLoginPass((v) => !v)}
											aria-label={showLoginPass ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
											className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
										>
											<EyeIcon open={showLoginPass} />
										</button>
									</div>

									{/* Remember me + Forgot password */}
									<div className="mt-0.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[13px]">
										<label className="group flex cursor-pointer items-center gap-2 font-semibold text-[#08203e] select-none">
											<input
												type="checkbox"
												checked={rememberMe}
												onChange={(e) => setRememberMe(e.target.checked)}
												className="peer sr-only"
											/>
											<span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border-2 border-amber-400 bg-white/40 transition peer-checked:border-amber-400 peer-checked:bg-amber-400 peer-focus-visible:ring-2 peer-focus-visible:ring-amber-200">
												{rememberMe && (
													<svg
														viewBox="0 0 24 24"
														fill="none"
														stroke="#08203e"
														strokeWidth="3.5"
														strokeLinecap="round"
														strokeLinejoin="round"
														className="h-3 w-3"
														aria-hidden="true"
													>
														<path d="M20 6 9 17l-5-5" />
													</svg>
												)}
											</span>
											<span>Ghi nhớ đăng nhập</span>
										</label>

										<button
											type="button"
											onClick={() => setShowForgotModal(true)}
											className="font-semibold text-[#08203e] underline-offset-4 transition hover:text-purple-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
										>
											Quên mật khẩu?
										</button>
									</div>

									{/* Primary Login CTA */}
									<div className="mt-2 flex justify-end">
										<button
											type="submit"
											className="h-11 min-w-[164px] cursor-pointer rounded-full bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#ec4899] px-8 text-sm font-bold tracking-wide text-white uppercase shadow-[0_10px_24px_-4px_rgba(147,51,234,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-4px_rgba(236,72,153,0.6)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300"
										>
											Đăng nhập
										</button>
									</div>

									{/* Social Login */}
									<div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 pt-2 sm:justify-between">
										<span className="text-[12.5px] font-semibold text-[#08203e] whitespace-nowrap">
											Hoặc đăng nhập bằng
										</span>
										<div className="flex items-center gap-2.5">
											<button
												type="button"
												onClick={() => handleSocialLogin("Google")}
												className="flex h-10 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#f97316] to-[#ef4444] px-5 text-xs font-bold text-white shadow-[0_8px_18px_-4px_rgba(239,68,68,0.5)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 whitespace-nowrap"
											>
												<GoogleIcon />
												<span>Google</span>
											</button>
											<button
												type="button"
												onClick={() => handleSocialLogin("Apple")}
												className="flex h-10 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#021b3d] to-[#0f172a] px-5 text-xs font-bold text-white shadow-[0_8px_18px_-4px_rgba(2,27,61,0.55)] transition duration-200 hover:-translate-y-0.5 hover:brightness-115 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 whitespace-nowrap"
											>
												<AppleIcon />
												<span>Apple</span>
											</button>
										</div>
									</div>

									{/* Mobile bottom switch link */}
									<p className="mt-2 text-center text-[13px] font-medium text-[#08203e] md:hidden">
										Chưa có tài khoản?{" "}
										<button
											type="button"
											onClick={() => toggleMode("signup")}
											className="font-bold underline underline-offset-4 transition hover:text-purple-900"
										>
											Đăng ký ngay
										</button>
									</p>
								</form>
							) : (
								<form
									key="signup-form"
									onSubmit={handleSignupSubmit}
									noValidate
									className="animate-panel flex flex-col gap-3.5"
								>
									<div className="mb-0.5 text-center">
										<h2 className="text-[21px] font-bold tracking-tight text-[#08203e] sm:text-[23px]">
											Tạo tài khoản mới
										</h2>
										<p className="mt-0.5 text-[12.5px] font-medium text-[#0b2a52]">
											Hoàn toàn miễn phí và chỉ mất một phút.
										</p>
									</div>

									{/* Username */}
									<div className="relative">
										<span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
												className="h-4.5 w-4.5"
												aria-hidden="true"
											>
												<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
												<circle cx="12" cy="7" r="4" />
											</svg>
										</span>
										<input
											id="signup-user"
											type="text"
											autoComplete="username"
											value={signupUser}
											onChange={(e) => setSignupUser(e.target.value)}
											placeholder="Tên đăng nhập"
											aria-label="Tên đăng nhập"
											className="glass-input h-11.5 w-full rounded-full pl-11 pr-5 text-sm font-medium text-slate-800 placeholder:text-slate-400"
										/>
									</div>

									{/* Email */}
									<div className="relative">
										<span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
												className="h-4.5 w-4.5"
												aria-hidden="true"
											>
												<rect width="20" height="16" x="2" y="4" rx="2" />
												<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
											</svg>
										</span>
										<input
											id="signup-email"
											type="email"
											autoComplete="email"
											value={signupEmail}
											onChange={(e) => setSignupEmail(e.target.value)}
											placeholder="Email"
											aria-label="Email"
											className="glass-input h-11.5 w-full rounded-full pl-11 pr-5 text-sm font-medium text-slate-800 placeholder:text-slate-400"
										/>
									</div>

									{/* Password */}
									<div className="relative">
										<span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
												className="h-4.5 w-4.5"
												aria-hidden="true"
											>
												<rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
												<path d="M7 11V7a5 5 0 0 1 10 0v4" />
											</svg>
										</span>
										<input
											id="signup-password"
											type={showSignupPass ? "text" : "password"}
											autoComplete="new-password"
											value={signupPass}
											onChange={(e) => setSignupPass(e.target.value)}
											placeholder="Mật khẩu (tối thiểu 6 ký tự)"
											aria-label="Mật khẩu"
											className="glass-input h-11.5 w-full rounded-full pl-11 pr-12 text-sm font-medium text-slate-800 placeholder:text-slate-400"
										/>
										<button
											type="button"
											onClick={() => setShowSignupPass((v) => !v)}
											aria-label={showSignupPass ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
											className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
										>
											<EyeIcon open={showSignupPass} />
										</button>
									</div>

									{/* Confirm Password */}
									<div className="relative">
										<span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
												className="h-4.5 w-4.5"
												aria-hidden="true"
											>
												<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
												<path d="m9 12 2 2 4-4" />
											</svg>
										</span>
										<input
											id="signup-confirm"
											type={showSignupConfirm ? "text" : "password"}
											autoComplete="new-password"
											value={signupConfirm}
											onChange={(e) => setSignupConfirm(e.target.value)}
											placeholder="Xác nhận mật khẩu"
											aria-label="Xác nhận mật khẩu"
											className="glass-input h-11.5 w-full rounded-full pl-11 pr-12 text-sm font-medium text-slate-800 placeholder:text-slate-400"
										/>
										<button
											type="button"
											onClick={() => setShowSignupConfirm((v) => !v)}
											aria-label={
												showSignupConfirm
													? "Ẩn mật khẩu xác nhận"
													: "Hiện mật khẩu xác nhận"
											}
											className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
										>
											<EyeIcon open={showSignupConfirm} />
										</button>
									</div>

									{/* Agree Terms */}
									<label className="mt-0.5 flex cursor-pointer items-start gap-2.5 px-1 text-[12.5px] font-semibold leading-snug text-[#08203e] select-none">
										<input
											type="checkbox"
											checked={agreeTerms}
											onChange={(e) => setAgreeTerms(e.target.checked)}
											className="peer sr-only"
										/>
										<span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border-2 border-amber-400 bg-white/40 transition peer-checked:border-amber-400 peer-checked:bg-amber-400 peer-focus-visible:ring-2 peer-focus-visible:ring-amber-200">
											{agreeTerms && (
												<svg
													viewBox="0 0 24 24"
													fill="none"
													stroke="#08203e"
													strokeWidth="3.5"
													strokeLinecap="round"
													strokeLinejoin="round"
													className="h-3 w-3"
													aria-hidden="true"
												>
													<path d="M20 6 9 17l-5-5" />
												</svg>
											)}
										</span>
										<span>
											Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật
										</span>
									</label>

									{/* Sign Up CTA */}
									<div className="mt-1.5 flex justify-end">
										<button
											type="submit"
											className="h-11 min-w-[164px] cursor-pointer rounded-full bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#ec4899] px-8 text-sm font-bold tracking-wide text-white uppercase shadow-[0_10px_24px_-4px_rgba(147,51,234,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-4px_rgba(236,72,153,0.6)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300"
										>
											Đăng ký
										</button>
									</div>

									{/* Mobile bottom switch link */}
									<p className="mt-1 text-center text-[13px] font-medium text-[#08203e] md:hidden">
										Đã có tài khoản?{" "}
										<button
											type="button"
											onClick={() => toggleMode("login")}
											className="font-bold underline underline-offset-4 transition hover:text-purple-900"
										>
											Đăng nhập
										</button>
									</p>
								</form>
							)}
						</div>
					</section>
				</div>

				{/* Mobile copyright */}
				<div className="relative z-20 pb-4 text-center text-xs font-medium text-white/85 md:hidden">
					© 2026 Hưng Thịnh Apple
				</div>
			</main>

			{/* Subtle Download Standalone HTML action outside card */}
			<a
				href="/hung-thinh-apple-auth.html"
				download="hung-thinh-apple-login-signup.html"
				className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/75 px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-white hover:text-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
			>
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.2"
					strokeLinecap="round"
					strokeLinejoin="round"
					className="h-3.5 w-3.5"
					aria-hidden="true"
				>
					<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
					<polyline points="7 10 12 15 17 10" />
					<line x1="12" x2="12" y1="15" y2="3" />
				</svg>
				<span>Tải file HTML đơn (standalone)</span>
			</a>

			{/* Forgot Password Modal */}
			{showForgotModal && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
					role="dialog"
					aria-modal="true"
					aria-labelledby="forgot-title"
				>
					<div className="animate-modal w-full max-w-sm rounded-[24px] border border-white/60 bg-white/95 p-6 shadow-2xl">
						<div className="flex items-start justify-between gap-3">
							<div>
								<h3 id="forgot-title" className="text-lg font-bold text-slate-900">
									Khôi phục mật khẩu
								</h3>
								<p className="mt-1 text-xs leading-relaxed text-slate-500">
									Nhập email đã đăng ký với Hưng Thịnh Apple để nhận liên kết đặt lại mật khẩu.
								</p>
							</div>
							<button
								type="button"
								onClick={() => setShowForgotModal(false)}
								aria-label="Đóng hộp thoại"
								className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
							>
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-4.5 w-4.5">
									<path d="M18 6 6 18M6 6l12 12" />
								</svg>
							</button>
						</div>

						<form onSubmit={handleForgotSubmit} className="mt-4 flex flex-col gap-3">
							<input
								type="email"
								value={forgotEmail}
								onChange={(e) => setForgotEmail(e.target.value)}
								placeholder="you@example.com"
								aria-label="Email khôi phục"
								className="h-11 w-full rounded-full border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-3 focus:ring-purple-200"
							/>
							<div className="flex justify-end gap-2 pt-1">
								<button
									type="button"
									onClick={() => setShowForgotModal(false)}
									className="rounded-full px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
								>
									Hủy
								</button>
								<button
									type="submit"
									className="rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ec4899] px-5 py-2 text-xs font-bold text-white shadow-md transition hover:brightness-105"
								>
									Gửi liên kết
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}
