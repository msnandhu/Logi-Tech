import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Truck, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Signup = () => {
    const [role, setRole] = useState('shipper'); // 'shipper' or 'driver'
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const { name, email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSignup = async (e) => {
        e.preventDefault();
        const toastId = toast.loading('Creating account...');

        try {
            const body = { name, email, password, role };
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            const parseRes = await response.json();

            if (response.ok) {
                localStorage.setItem('token', parseRes.token);
                toast.success('Account Created Successfully!', { id: toastId });

                // Small delay to let the toast be seen
                setTimeout(() => {
                    if (role === 'shipper') {
                        navigate('/shipper-dashboard');
                    } else {
                        navigate('/driver-dashboard');
                    }
                }, 1000);
            } else {
                toast.error(parseRes.message || 'Registration Failed', { id: toastId });
            }
        } catch (err) {
            console.error(err);
            toast.error('Server Connection Error', { id: toastId });
        }
    };

    return (
        <div className="min-h-screen pt-20 flex items-center justify-center bg-primary p-4">
            <div className="w-full max-w-md bg-primary-light border border-white/10 rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
                        <p className="text-slate">Join LogiTech to optimize your logistics</p>
                    </div>

                    {/* Role Toggle */}
                    <div className="flex bg-primary rounded-lg p-1 mb-8 border border-white/5">
                        <button
                            onClick={() => setRole('shipper')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-colors ${role === 'shipper' ? 'bg-primary-light shadow text-accent font-bold' : 'text-slate hover:text-white'
                                }`}
                        >
                            <User size={18} /> Shipper
                        </button>
                        <button
                            onClick={() => setRole('driver')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-colors ${role === 'driver' ? 'bg-primary-light shadow text-accent font-bold' : 'text-slate hover:text-white'
                                }`}
                        >
                            <Truck size={18} /> Driver
                        </button>
                    </div>

                    <form onSubmit={handleSignup} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-light mb-2">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={name}
                                onChange={onChange}
                                className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                                placeholder="John Doe"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-light mb-2">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={email}
                                onChange={onChange}
                                className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-light mb-2">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={password}
                                onChange={onChange}
                                className="w-full bg-primary border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <button type="submit" className="w-full btn-solid py-3 rounded-lg flex items-center justify-center gap-2 group">
                            Create Account
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-slate">
                        Already have an account? <Link to="/login" className="text-accent hover:underline">Login</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
