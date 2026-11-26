export default function Footer() {
    return (
        <footer className="relative z-10 py-8">
            <div className="w-full max-w-5xl mx-auto px-4 text-center">
                <div className="rounded-2xl border border-emerald-200 bg-white/90 px-6 py-5 shadow-[0_12px_30px_-28px_rgba(16,185,129,0.35)]">
                    <p className="text-slate-700 font-medium">&copy; {new Date().getFullYear()} JC Coaching. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}