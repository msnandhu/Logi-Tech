import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { MapPin, DollarSign, Clock, Navigation, CheckCircle, X } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const DriverDashboard = () => {
    // Basic coordinates for demo (Mumbai center)
    const position = [19.0760, 72.8777];
    const [currentTrip, setCurrentTrip] = useState(null);
    const [selectedLoad, setSelectedLoad] = useState(null);
    const [loads, setLoads] = useState([]);

    const fetchLoads = async () => {
        try {
            // Using Mumbai coordinates for MVP testing
            const [lat, lng] = position;
            const res = await fetch(`http://localhost:5000/api/loads/match?lat=${lat}&lng=${lng}&radius=500`); // 500km radius for testing
            const data = await res.json();
            // Filter locally for status if needed, though backend does it too
            setLoads(data);
        } catch (err) {
            console.error(err);
            toast.error('Failed to fetch matched loads');
        }
    };

    useEffect(() => {
        fetchLoads();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleBid = async () => {
        try {
            const res = await fetch(`http://localhost:5000/api/loads/${selectedLoad._id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'assigned' })
            });
            if (res.ok) {
                const updatedLoad = await res.json();
                setCurrentTrip(updatedLoad);
                setLoads(loads.filter(l => l._id !== selectedLoad._id));
                setSelectedLoad(null);
                toast.success('Load Accepted Successfully!');
            }
        } catch (err) {
            console.error(err);
            toast.error('Failed to accept load');
        }
    };

    const handleCancelTrip = async () => {
        if (confirm('Are you sure you want to cancel this trip?')) {
            try {
                const res = await fetch(`http://localhost:5000/api/loads/${currentTrip._id}/status`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: 'open' })
                });
                if (res.ok) {
                    const updatedLoad = await res.json();
                    setLoads([updatedLoad, ...loads]);
                    setCurrentTrip(null);
                    toast.success('Trip Cancelled');
                }
            } catch (err) {
                console.error(err);
                toast.error('Failed to cancel trip');
            }
        }
    };

    return (
        <div className="pt-20 min-h-screen bg-primary px-4 pb-8 relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Driver Dashboard</h1>
                        <p className="text-slate">Welcome back, Rajesh Kumar</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary-light px-4 py-2 rounded-lg border border-white/10">
                            <span className="text-slate text-sm">Status:</span>
                            <span className="text-accent font-bold ml-2">
                                {currentTrip ? 'En Route' : 'Going Home'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Map View */}
                    <div className="lg:col-span-2">
                        <div className="bg-primary-light rounded-xl border border-white/10 overflow-hidden shadow-xl h-[500px] relative z-0">
                            <MapContainer center={position} zoom={11} style={{ height: '100%', width: '100%' }}>
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <Marker position={position}>
                                    <Popup>
                                        Current Location <br /> Waiting for loads.
                                    </Popup>
                                </Marker>
                            </MapContainer>

                            {/* Overlay Card */}
                            <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur p-4 rounded-lg border border-white/10 z-[400] max-w-xs">
                                {currentTrip ? (
                                    <>
                                        <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                                            <CheckCircle size={16} /> Load Accepted
                                        </h4>
                                        <div className="flex items-start gap-2 text-slate-light text-sm">
                                            <Navigation size={16} className="mt-1 text-accent" />
                                            <div>
                                                <p className="font-semibold text-white">En route to {currentTrip.destination?.address || currentTrip.destination || 'Destination'}</p>
                                                <p>Pickup: {currentTrip.pickupDate ? new Date(currentTrip.pickupDate).toLocaleDateString() : 'Today'}</p>
                                                <p className="text-accent mt-1 font-bold">Earn: ₹{currentTrip.price?.toLocaleString('en-IN')}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={handleCancelTrip}
                                            className="w-full mt-3 bg-red-500/10 text-red-400 text-xs font-bold py-2 rounded hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-1"
                                        >
                                            <X size={14} /> Cancel Trip
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <h4 className="text-white font-bold mb-2">Destination Set</h4>
                                        <div className="flex items-start gap-2 text-slate-light text-sm">
                                            <Navigation size={16} className="mt-1 text-accent" />
                                            <div>
                                                <p className="font-semibold text-white">Pune, MH</p>
                                                <p>Searching for loads along Mumbai-Pune Expy.</p>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Info */}
                    <div className="space-y-6">
                        <div className="card">
                            <h3 className="text-lg font-bold text-white mb-4">Earnings Summary</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate">This Week</span>
                                    <span className="text-accent font-bold text-xl">₹45,000</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate">Fuel Saved</span>
                                    <span className="text-emerald-400 font-bold">₹12,500</span>
                                </div>
                                <div className="w-full bg-primary h-2 rounded-full overflow-hidden">
                                    <div className="bg-accent h-full w-[70%]"></div>
                                </div>
                                <div className="text-xs text-center text-slate">70% to weekly goal</div>
                            </div>
                        </div>

                        <div className="card">
                            <h3 className="text-lg font-bold text-white mb-4">Available Return Loads</h3>
                            <div className="space-y-3">
                                {loads.map((load) => (
                                    <div key={load.id} className="bg-primary p-3 rounded border border-white/5 hover:border-accent/30 transition-colors cursor-pointer group">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-white font-semibold">Load #{load.id}</span>
                                            <span className="text-accent font-bold">₹{load.price.toLocaleString('en-IN')}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-light mb-1">
                                            <MapPin size={14} /> To: {load.to}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-slate">
                                            <Clock size={12} /> Pickup: {load.pickup}
                                        </div>
                                        <button
                                            onClick={() => setSelectedLoad(load)}
                                            className="w-full mt-3 bg-accent/10 text-accent font-bold text-xs py-2 rounded hover:bg-accent hover:text-primary transition-colors"
                                        >
                                            View Details
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Load Details Modal */}
            {selectedLoad && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm">
                    <div className="bg-primary-light border border-white/10 rounded-2xl w-full max-w-md shadow-2xl">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <div className="text-accent text-sm font-bold tracking-wider uppercase mb-1">New Opportunity</div>
                                    <h2 className="text-2xl font-bold text-white">Load #{selectedLoad.id}</h2>
                                </div>
                                <button onClick={() => setSelectedLoad(null)} className="text-slate hover:text-white">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="p-4 bg-primary rounded-lg border border-white/5">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-slate text-sm">Target Price</span>
                                        <span className="text-2xl font-bold text-white">₹{selectedLoad.price?.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate text-sm">Distance</span>
                                        <span className="text-white font-mono">150 km</span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-slate-light">
                                        <MapPin className="text-emerald-400" size={18} />
                                        <span>To: <strong className="text-white">{selectedLoad.destination?.address || selectedLoad.destination || 'Unknown'}</strong></span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-light">
                                        <Clock className="text-blue-400" size={18} />
                                        <span>Pickup: <strong className="text-white">Today</strong></span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-light">
                                        <div className="bg-purple-500/20 p-1 rounded">
                                            <Navigation className="text-purple-400" size={14} />
                                        </div>
                                        <span>Commodity: <strong className="text-white">{selectedLoad.goodsType || selectedLoad.weight + ' kg'}</strong></span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setSelectedLoad(null)}
                                    className="flex-1 py-3 rounded-lg border border-white/10 text-slate hover:text-white font-medium"
                                >
                                    Decline
                                </button>
                                <button
                                    onClick={handleBid}
                                    className="flex-1 py-3 rounded-lg btn-solid flex items-center justify-center gap-2"
                                >
                                    <CheckCircle size={18} />
                                    Accept Load
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DriverDashboard;
