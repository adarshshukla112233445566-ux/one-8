import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import logoImg from '@/imports/image-1.png';
import heroShoe from '@/imports/image-2.png';

export function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1400);
  };

  const handleGoogle = () => {
    setGoogleLoading(true);
    setTimeout(() => { setGoogleLoading(false); setSubmitted(true); }, 1400);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-black relative overflow-hidden flex-col">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          }}
        />
        <div className="relative z-10 p-10">
          <Link to="/">
            <img src={logoImg} alt="One Eight" className="w-12 h-12 object-contain" />
          </Link>
        </div>
        <div className="flex-1 flex items-center justify-center relative z-10 px-12">
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md"
          >
            <img
              src={heroShoe}
              alt="One Eight crimson leather sneaker"
              className="w-full object-contain drop-shadow-[0_40px_60px_rgba(255,255,255,0.08)]"
            />
          </motion.div>
        </div>
        <div className="relative z-10 p-10 pb-12">
          <p className="text-white/30 text-xs tracking-[0.25em] uppercase">
            Handcrafted leather. Iconic silhouettes.
          </p>
        </div>
        <div className="absolute bottom-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Right — form panel */}
      <div className="w-full lg:w-1/2 bg-[#F5F5F5] flex flex-col">
        <div className="lg:hidden p-6 bg-black">
          <Link to="/">
            <img src={logoImg} alt="One Eight" className="w-10 h-10 object-contain" />
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-12 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center mx-auto">
                  <img src={logoImg} alt="" className="w-9 h-9 object-contain" />
                </div>
                <h2 className="text-3xl font-black tracking-tight">Welcome to One Eight.</h2>
                <p className="text-black/50">Your account is ready. Start exploring.</p>
                <Link to="/">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-black text-white py-4 font-bold tracking-widest text-sm uppercase flex items-center justify-center gap-2"
                  >
                    Enter the store
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </motion.div>
            ) : (
              <>
                <div className="mb-10">
                  <p className="text-xs tracking-[0.2em] uppercase text-black/40 mb-3">One Eight</p>
                  <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none">
                    Create account.
                  </h1>
                </div>

                {/* Google */}
                <motion.button
                  type="button"
                  onClick={handleGoogle}
                  disabled={googleLoading || loading}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-white border border-black/10 hover:border-black/30 transition-colors py-3.5 flex items-center justify-center gap-3 text-sm font-semibold disabled:opacity-50 mb-6"
                >
                  {googleLoading ? (
                    <span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  )}
                  Continue with Google
                </motion.button>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1 h-px bg-black/10" />
                  <span className="text-xs text-black/30 tracking-widest uppercase">or</span>
                  <div className="flex-1 h-px bg-black/10" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-widest uppercase text-black/50">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={set('name')}
                      placeholder="Alex Rivera"
                      className="w-full bg-white border border-black/10 px-4 py-3.5 text-sm focus:outline-none focus:border-black transition-colors placeholder:text-black/25"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-widest uppercase text-black/50">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={set('email')}
                      placeholder="you@example.com"
                      className="w-full bg-white border border-black/10 px-4 py-3.5 text-sm focus:outline-none focus:border-black transition-colors placeholder:text-black/25"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-widest uppercase text-black/50">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        value={form.password}
                        onChange={set('password')}
                        placeholder="Min. 8 characters"
                        className="w-full bg-white border border-black/10 px-4 py-3.5 text-sm focus:outline-none focus:border-black transition-colors placeholder:text-black/25 pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-black/30 hover:text-black transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {form.password.length > 0 && (
                      <div className="flex gap-1 pt-1">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${
                              form.password.length >= i * 3
                                ? i <= 1 ? 'bg-red-400' : i <= 2 ? 'bg-orange-400' : i <= 3 ? 'bg-yellow-400' : 'bg-green-500'
                                : 'bg-black/10'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading || googleLoading}
                    whileHover={{ scale: loading ? 1 : 1.01 }}
                    whileTap={{ scale: loading ? 1 : 0.99 }}
                    className="w-full bg-black text-white py-4 font-bold tracking-widest text-sm uppercase mt-2 flex items-center justify-center gap-2 disabled:opacity-60 transition-opacity"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Creating account…
                      </span>
                    ) : (
                      <>
                        Create account
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>
                </form>

                <p className="text-center text-sm text-black/50 mt-8">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-black font-semibold underline underline-offset-2 hover:opacity-60 transition-opacity"
                  >
                    Sign in
                  </Link>
                </p>
              </>
            )}
          </motion.div>
        </div>

        <div className="p-6 md:px-16 border-t border-black/5">
          <Link
            to="/"
            className="text-xs tracking-widest uppercase text-black/30 hover:text-black transition-colors"
          >
            ← Back to store
          </Link>
        </div>
      </div>
    </div>
  );
}
