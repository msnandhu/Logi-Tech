import { useState } from 'react';
import { Plus, Package, Map, AlertCircle, DollarSign, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const ShipperDashboard = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeLoads, setActiveLoads] = useState([
        { id: '8491', route: 'Mumbai -> Delhi', status: 'Pending', carrier: '-', price: 45000, coords: [19.0760, 72.8777] },
        { id: '8492', route: 'Bangalore -> Chennai', status: 'Picked Up', carrier: 'FastLane Trans', price: 18500, coords: [12.9716, 77.5946] },
        { id: '8493', route: 'Hyderabad -> Pune', status: 'In Transit', carrier: 'QuickHaul', price: 22000, coords: [17.3850, 78.4867] },
    ]);

    const [formData, setFormData] = useState({
        origin: '',
        destination: '',
        weight: '',
        price: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const toastId = toast.loading('Posting Load...');

        try {
            // Get user from local storage
            const user = JSON.parse(localStorage.getItem('user'));
            const shipperId = user?._id || user?.id; // Handle both cases

            if (!shipperId) {
                toast.error('You must be logged in to post a load');
                return;
            }

            // Mock geocoding: Randomize coordinates around India for demo
            // Center roughly (20.59, 78.96). 
            // In a real app, we'd use a Geocoding API here.
            const originLng = 72 + Math.random() * 10; // Approx longitudes
            const originLat = 18 + Math.random() * 10; // Approx latitudes

            const loadData = {
                shipper: shipperId,
                origin: {
                    address: formData.origin,
                    coordinates: [originLng, originLat] // [lng, lat] for Mongo
                },
                destination: {
                    address: formData.destination,
                    coordinates: [originLng + 1, originLat + 1] // Just somewhere else
                },
                weight: formData.weight,
                price: formData.price,
                goodsType: 'General', // Default
                status: 'open', // Schema uses lowercase 'open' by default
                pickupDate: new Date()
            };

            const response = await fetch('http://localhost:5000/api/loads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(loadData)
            });

            if (response.ok) {
                const newLoad = await response.json();

                // Format for UI (lat/lng swap for Leaflet, route string)
                const formattedLoad = {
                    ...newLoad,
                    id: newLoad._id.slice(-4),
                    route: `${newLoad.origin.address} -> ${newLoad.destination.address}`,
                    coords: [newLoad.origin.coordinates.coordinates[1], newLoad.origin.coordinates.coordinates[0]], // Swap lng,lat to lat,lng
                    carrier: '-'
                };

                setActiveLoads([formattedLoad, ...activeLoads]);
                setIsModalOpen(false);
                setFormData({ origin: '', destination: '', weight: '', price: '' });
                toast.success('Load Posted Successfully!', { id: toastId });
            } else {
                toast.error('Failed to post load', { id: toastId });
            }
        } catch (err) {
            console.error(err);
            toast.error('Server Error', { id: toastId });
        }
    };

    return (
        <div className="pt-20 min-h-screen bg-primary px-4 pb-8 relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Shipper Dashboard</h1>
                        <p className="text-slate">Manage your freight and track shipments</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="btn-solid flex items-center gap-2"
                    >
                        <Plus size={20} />
                        Post New Load
                    </button>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="card flex items-center gap-4">
                        <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
                            <Package size={24} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-white">{activeLoads.length}</div>
                            <div className="text-xs text-slate uppercase">Active Loads</div>
                        </div>
                    </div>
                    {/* ... other stats remain static for demo ... */}
                    <div className="card flex items-center gap-4">
                        <div className="p-3 bg-accent/20 rounded-lg text-accent">
                            <Map size={24} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-white">8</div>
                            <div className="text-xs text-slate uppercase">In Transit</div>
                        </div>
                    </div>
                    <div className="card flex items-center gap-4">
                        <div className="p-3 bg-yellow-500/20 rounded-lg text-yellow-400">
                            <AlertCircle size={24} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-white">2</div>
                            <div className="text-xs text-slate uppercase">Pending Bids</div>
                        </div>
                    </div>
                    <div className="card flex items-center gap-4">
                        <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
                            <DollarSign size={24} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-white">₹3.5L</div>
                            <div className="text-xs text-slate uppercase">Monthly Spend</div>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Active Loads Table */}
                    <div className="lg:col-span-2 card overflow-hidden">
                        <h3 className="text-lg font-bold text-white mb-6">Recent Shipments</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-primary border-b border-white/5 text-slate-light text-sm uppercase">
                                    <tr>
                                        <th className="px-4 py-3">Load ID</th>
                                        <th className="px-4 py-3">Route</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3">Carrier</th>
                                        <th className="px-4 py-3">Price</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-sm">
                                    {activeLoads.map((load) => (
                                        <tr key={load.id} className="hover:bg-white/5 transition-colors">
                                            <td className="px-4 py-3 font-mono text-accent">#L-{load.id}</td>
                                            <td className="px-4 py-3 text-white">{load.route}</td>
                                            <td className="px-4 py-3">
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${load.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                                                    load.status === 'Picked Up' ? 'bg-blue-500/20 text-blue-400' :
                                                        'bg-emerald-500/20 text-emerald-400'
                                                    }`}>
                                                    {load.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-light">{load.carrier}</td>
                                            <td className="px-4 py-3 text-white font-medium">₹{load.price.toLocaleString('en-IN')}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Live Map Preview */}
                    <div className="card h-full min-h-[400px] flex flex-col">
                        <h3 className="text-lg font-bold text-white mb-4">Live Tracking</h3>
                        <div className="flex-grow bg-primary rounded border border-white/5 relative overflow-hidden">
                            <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                {activeLoads.map((load) => (
                                    <Marker
                                        key={load.id}
                                        position={load.coords || [20.59, 78.96]}
                                    >
                                        <Popup>
                                            Load #{load.id} <br /> {load.route}
                                        </Popup>
                                    </Marker>
                                ))}
                            </MapContainer>

                            <div className="absolute bottom-4 right-4 z-[400]">
                                <div className="bg-primary/90 p-4 rounded-lg backdrop-blur border border-white/10 text-xs">
                                    <p className="text-white font-bold mb-1">Live Fleet Status</p>
                                    <div className="flex items-center gap-2 text-emerald-400">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                        </span>
                                        All Systems Normal
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Post Load Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm">
                    <div className="bg-primary-light border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl">
                        <div className="flex justify-between items-center p-6 border-b border-white/5">
                            <h2 className="text-2xl font-bold text-white">Post New Load</h2>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-slate hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-light mb-1">Origin (City)</label>
                                    <input
                                        type="text"
                                        name="origin"
                                        value={formData.origin}
                                        onChange={handleInputChange}
                                        className="w-full bg-primary border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent"
                                        placeholder="e.g. Mumbai"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-light mb-1">Destination (City)</label>
                                    <input
                                        type="text"
                                        name="destination"
                                        value={formData.destination}
                                        onChange={handleInputChange}
                                        className="w-full bg-primary border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent"
                                        placeholder="e.g. Delhi"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-light mb-1">Weight (kg)</label>
                                <input
                                    type="number"
                                    name="weight"
                                    value={formData.weight}
                                    onChange={handleInputChange}
                                    className="w-full bg-primary border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent"
                                    placeholder="e.g. 5000"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-light mb-1">Target Price (₹)</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleInputChange}
                                    className="w-full bg-primary border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent"
                                    placeholder="e.g. 25000"
                                    required
                                />
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 text-slate hover:text-white font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn-solid py-2 px-6 rounded-lg"
                                >
                                    Post Load
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ShipperDashboard;
