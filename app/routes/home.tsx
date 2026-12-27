import { AuthPage } from "../components/AuthPage";

export function meta() {
	return [
		{ title: "Hưng Thịnh Apple — Đăng nhập & Đăng ký" },
		{
			name: "description",
			content:
				"Cổng đăng nhập và đăng ký tài khoản hiện đại của Hưng Thịnh Apple.",
		},
	];
}

export default function Home() {
	return <AuthPage />;
}
