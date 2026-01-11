import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { useNavigate, Link } from 'react-router-dom';
import { Check, Truck, CreditCard, User, MapPin, ChevronRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Steps = { LOGIN: 1, ADDRESS: 2, SUMMARY: 3, PAYMENT: 4 };

const Checkout = () => {
    const { cartItems, totalPrice, totalItems, clearCart } = useCart();
    const { currentUser } = useAuth();
    const { placeOrder } = useOrder();
    const navigate = useNavigate();

    // If logged in, skip Step 1
    const [currentStep, setCurrentStep] = useState(currentUser ? Steps.ADDRESS : Steps.LOGIN);
    const [completedSteps, setCompletedSteps] = useState(currentUser ? [Steps.LOGIN] : []);

    // Update state when auth changes
    useEffect(() => {
        if (currentUser && currentStep === Steps.LOGIN) {
            setCurrentStep(Steps.ADDRESS);
            setCompletedSteps([Steps.LOGIN]);
        }
    }, [currentUser]);

    const [address, setAddress] = useState({
        name: currentUser?.name || '',
        phone: '',
        pincode: '',
        locality: '',
        address: '',
        city: '',
        state: '',
        landmark: '',
        type: 'Home'
    });

    const [paymentMethod, setPaymentMethod] = useState('upi');

    const handleAddressSubmit = (e) => {
        e.preventDefault();
        setCompletedSteps([...completedSteps, Steps.ADDRESS]);
        setCurrentStep(Steps.SUMMARY);
    };

    const handlePlaceOrder = () => {
        // Save order
        placeOrder({
            items: cartItems,
            total: totalPrice,
            address: address,
            paymentMethod: paymentMethod,
            timestamp: new Date().toISOString()
        });

        // Clear cart and Redirect
        clearCart();
        // Simulate payment delay
        setTimeout(() => {
            navigate('/profile'); // Redirect to profile/orders
        }, 1000);
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="text-center">
                    <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="w-10 h-10 text-slate-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Your cart is empty</h2>
                    <p className="text-slate-500 mb-8">Add something from the menu to checkout.</p>
                    <Link to="/menu" className="px-8 py-3 bg-primary-600 text-white font-bold rounded-lg shadow-lg hover:bg-primary-700 transition-all">
                        Browse Menu
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 py-8">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex flex-col lg:flex-row gap-6">

                    {/* Main Steps Column */}
                    <div className="flex-1 space-y-4">

                        {/* Step 1: Login */}
                        <div className="bg-white rounded-md shadow-sm overflow-hidden">
                            {currentStep === Steps.LOGIN && !currentUser ? (
                                <div className="p-6">
                                    <h3 className="text-lg font-bold bg-primary-600 text-white px-3 py-1 inline-block rounded-sm mb-4">1. Login or Signup</h3>
                                    <div className="flex flex-col md:flex-row gap-8">
                                        <div className="flex-1">
                                            <p className="text-slate-500 text-sm mb-4">
                                                Login to easily manage orders, view history, and use saved addresses.
                                            </p>
                                            <Link to="/login" className="block w-full text-center py-3 bg-primary-600 text-white font-bold rounded hover:bg-primary-700 mb-3">
                                                Login
                                            </Link>
                                            <div className="text-center">
                                                <Link to="/signup" className="text-primary-600 font-semibold text-sm hover:underline">
                                                    Create an account?
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="flex-1 border-t md:border-t-0 md:border-l border-slate-200 pt-6 md:pt-0 md:pl-8">
                                            <p className="text-slate-500 text-sm mb-4">
                                                Checkout as a guest? You can create an account later.
                                            </p>
                                            <div className="space-y-3">
                                                <input type="email" placeholder="Enter Email / Mobile number" className="w-full p-3 border border-slate-300 rounded focus:border-primary-500 outline-none" />
                                                <button
                                                    onClick={() => {
                                                        setCompletedSteps([...completedSteps, Steps.LOGIN]);
                                                        setCurrentStep(Steps.ADDRESS);
                                                    }}
                                                    className="w-full py-3 bg-white border-2 border-primary-600 text-primary-600 font-bold rounded hover:bg-primary-50"
                                                >
                                                    Continue as Guest
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-4 flex items-center justify-between bg-white text-slate-800">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 bg-slate-200 text-slate-500 font-bold flex items-center justify-center text-xs rounded-sm">1</div>
                                        <div>
                                            <h3 className="font-bold text-slate-600 uppercase text-sm">Login</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <User className="w-4 h-4 text-slate-500" />
                                                <span className="font-semibold">{currentUser ? currentUser.name : 'Guest User'}</span>
                                                {currentUser && <span className="text-slate-500 text-sm ml-1">({currentUser.email})</span>}
                                            </div>
                                        </div>
                                    </div>
                                    {!currentUser && completedSteps.includes(Steps.LOGIN) && (
                                        <button onClick={() => setCurrentStep(Steps.LOGIN)} className="text-primary-600 font-bold text-sm border border-slate-300 px-4 py-1 rounded-sm hover:bg-slate-50">
                                            CHANGE
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Step 2: Address */}
                        <div className="bg-white rounded-md shadow-sm overflow-hidden">
                            {currentStep === Steps.ADDRESS ? (
                                <div className="p-6">
                                    <h3 className="text-lg font-bold bg-primary-600 text-white px-3 py-1 inline-block rounded-sm mb-6">2. Delivery Address</h3>
                                    <form onSubmit={handleAddressSubmit}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <input required type="text" placeholder="Name" value={address.name} onChange={e => setAddress({ ...address, name: e.target.value })} className="p-3 border border-slate-300 rounded focus:border-primary-500 outline-none" />
                                            <input required type="tel" placeholder="10-digit mobile number" value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} className="p-3 border border-slate-300 rounded focus:border-primary-500 outline-none" />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <input required type="text" placeholder="Pincode" value={address.pincode} onChange={e => setAddress({ ...address, pincode: e.target.value })} className="p-3 border border-slate-300 rounded focus:border-primary-500 outline-none" />
                                            <input required type="text" placeholder="Locality" value={address.locality} onChange={e => setAddress({ ...address, locality: e.target.value })} className="p-3 border border-slate-300 rounded focus:border-primary-500 outline-none" />
                                        </div>
                                        <div className="mb-4">
                                            <textarea required rows="3" placeholder="Address (Area and Street)" value={address.address} onChange={e => setAddress({ ...address, address: e.target.value })} className="w-full p-3 border border-slate-300 rounded focus:border-primary-500 outline-none" />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <input required type="text" placeholder="City/District/Town" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} className="p-3 border border-slate-300 rounded focus:border-primary-500 outline-none" />
                                            <select required value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} className="p-3 border border-slate-300 rounded focus:border-primary-500 outline-none bg-white">
                                                <option value="">-- Select State --</option>
                                                <option value="California">California</option>
                                                <option value="New York">New York</option>
                                                <option value="Texas">Texas</option>
                                                {/* Add more states as needed */}
                                            </select>
                                        </div>

                                        {/* Google Maps Mock Integration */}
                                        <div className="mb-6 border border-slate-200 rounded-lg overflow-hidden">
                                            <div className="bg-slate-100 p-3 border-b border-slate-200 flex items-center justify-between">
                                                <span className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                                    <MapPin className="w-4 h-4 text-red-500" /> Confirm Location
                                                </span>
                                                <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded border border-slate-200">Google Maps Integration</span>
                                            </div>
                                            <div className="h-48 bg-slate-100 relative group cursor-pointer" title="Mock Map View">
                                                {/* Simulated Map View - Using a placeholder pattern */}
                                                <iframe
                                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555098464!2d-122.507640204439!3d37.757814996609724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1709865432101!5m2!1sen!2sus"
                                                    width="100%"
                                                    height="100%"
                                                    style={{ border: 0, opacity: 0.8 }}
                                                    allowFullScreen=""
                                                    loading="lazy"
                                                    referrerPolicy="no-referrer-when-downgrade"
                                                    className="grayscale hover:grayscale-0 transition-all duration-300"
                                                ></iframe>
                                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                                    <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg text-xs font-bold text-slate-800 flex items-center gap-2">
                                                        <MapPin className="w-4 h-4 text-red-600 animate-bounce" />
                                                        Drag to adjust pin
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <button type="submit" className="px-8 py-4 bg-orange-500 text-white font-bold rounded shadow hover:bg-orange-600 transition-colors uppercase text-sm">
                                                Save and Deliver Here
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            ) : (
                                <div className="p-4 flex items-center justify-between bg-white text-slate-800">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 bg-slate-200 text-slate-500 font-bold flex items-center justify-center text-xs rounded-sm">2</div>
                                        <div>
                                            <h3 className="font-bold text-slate-600 uppercase text-sm">Delivery Address</h3>
                                            {completedSteps.includes(Steps.ADDRESS) && (
                                                <p className="text-sm font-medium mt-1">
                                                    {address.name}, {address.locality}, {address.city} - {address.pincode}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    {completedSteps.includes(Steps.ADDRESS) && (
                                        <button onClick={() => setCurrentStep(Steps.ADDRESS)} className="text-primary-600 font-bold text-sm border border-slate-300 px-4 py-1 rounded-sm hover:bg-slate-50">
                                            CHANGE
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Step 3: Order Summary */}
                        <div className="bg-white rounded-md shadow-sm overflow-hidden">
                            {currentStep === Steps.SUMMARY ? (
                                <div className="p-6">
                                    <h3 className="text-lg font-bold bg-primary-600 text-white px-3 py-1 inline-block rounded-sm mb-6">3. Order Summary</h3>
                                    <div className="space-y-4 mb-6">
                                        {cartItems.map((item) => (
                                            <div key={item.id} className="flex gap-4 border-b border-slate-100 pb-4">
                                                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-sm" />
                                                <div className="flex-1">
                                                    <h4 className="font-medium text-slate-800">{item.name}</h4>
                                                    <p className="text-slate-500 text-sm mt-1">{item.description}</p>
                                                    <div className="flex items-center gap-4 mt-2">
                                                        <span className="font-bold text-slate-800">${item.price}</span>
                                                        <span className="text-slate-500 text-sm">Qty: {item.quantity}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => {
                                            setCompletedSteps([...completedSteps, Steps.SUMMARY]);
                                            setCurrentStep(Steps.PAYMENT);
                                        }}
                                        className="px-8 py-4 bg-orange-500 text-white font-bold rounded shadow hover:bg-orange-600 transition-colors uppercase text-sm"
                                    >
                                        Continue
                                    </button>
                                </div>
                            ) : (
                                <div className="p-4 flex items-center justify-between bg-white text-slate-800">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 bg-slate-200 text-slate-500 font-bold flex items-center justify-center text-xs rounded-sm">3</div>
                                        <div>
                                            <h3 className="font-bold text-slate-600 uppercase text-sm">Order Summary</h3>
                                            {completedSteps.includes(Steps.SUMMARY) && (
                                                <p className="text-sm font-medium mt-1">{totalItems} Items</p>
                                            )}
                                        </div>
                                    </div>
                                    {completedSteps.includes(Steps.SUMMARY) && (
                                        <button onClick={() => setCurrentStep(Steps.SUMMARY)} className="text-primary-600 font-bold text-sm border border-slate-300 px-4 py-1 rounded-sm hover:bg-slate-50">
                                            CHANGE
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Step 4: Payment */}
                        <div className="bg-white rounded-md shadow-sm overflow-hidden">
                            {currentStep === Steps.PAYMENT ? (
                                <div className="p-6">
                                    <h3 className="text-lg font-bold bg-primary-600 text-white px-3 py-1 inline-block rounded-sm mb-6">4. Payment Options</h3>

                                    <div className="space-y-4">
                                        <label className={`flex items-center p-4 border rounded cursor-pointer ${paymentMethod === 'upi' ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200'}`}>
                                            <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4 text-primary-600" />
                                            <div className="ml-4 flex items-center gap-3">
                                                <div className="p-1 bg-white rounded border border-slate-100">
                                                    <CreditCard className="w-6 h-6 text-green-600" />
                                                </div>
                                                <span className="font-medium text-slate-700">UPI / Wallets</span>
                                            </div>
                                        </label>

                                        <label className={`flex items-center p-4 border rounded cursor-pointer ${paymentMethod === 'card' ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200'}`}>
                                            <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4 text-primary-600" />
                                            <div className="ml-4 flex items-center gap-3">
                                                <div className="p-1 bg-white rounded border border-slate-100">
                                                    <CreditCard className="w-6 h-6 text-blue-600" />
                                                </div>
                                                <span className="font-medium text-slate-700">Credit / Debit / ATM Card</span>
                                            </div>
                                        </label>

                                        <label className={`flex items-center p-4 border rounded cursor-pointer ${paymentMethod === 'cod' ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200'}`}>
                                            <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4 text-primary-600" />
                                            <div className="ml-4 flex items-center gap-3">
                                                <div className="p-1 bg-white rounded border border-slate-100">
                                                    <Truck className="w-6 h-6 text-orange-600" />
                                                </div>
                                                <span className="font-medium text-slate-700">Cash on Delivery</span>
                                            </div>
                                        </label>
                                    </div>

                                    <div className="mt-8 flex items-center justify-between pt-4 border-t border-slate-100">
                                        <div className="text-slate-500 text-sm font-medium">
                                            Total Payable: <span className="text-xl font-bold text-slate-800 ml-2">${totalPrice.toFixed(2)}</span>
                                        </div>
                                        <button
                                            onClick={handlePlaceOrder}
                                            className="px-8 py-4 bg-orange-500 text-white font-bold rounded shadow hover:bg-orange-600 transition-colors uppercase text-sm"
                                        >
                                            Place Order
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-4 flex items-center gap-3 bg-white text-slate-800 opacity-60">
                                    <div className="w-6 h-6 bg-slate-200 text-slate-500 font-bold flex items-center justify-center text-xs rounded-sm">4</div>
                                    <h3 className="font-bold text-slate-600 uppercase text-sm">Payment Options</h3>
                                </div>
                            )}
                        </div>

                    </div>

                    {/* Price Details Sidebar */}
                    <div className="lg:w-1/3">
                        <div className="bg-white rounded-md shadow-sm p-4 sticky top-24">
                            <h2 className="text-slate-500 font-bold uppercase text-md border-b border-slate-100 pb-3 mb-4">Price Details</h2>
                            <div className="space-y-4 text-slate-700 text-sm mb-6">
                                <div className="flex justify-between">
                                    <span>Price ({totalItems} items)</span>
                                    <span>${totalPrice.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-green-600">
                                    <span>Discount</span>
                                    <span>-$10.00</span>
                                </div>
                                <div className="flex justify-between text-green-600">
                                    <span>Delivery Charges</span>
                                    <span>FREE</span>
                                </div>
                            </div>
                            <div className="border-t border-slate-200 border-dashed pt-4 mb-4">
                                <div className="flex justify-between font-bold text-lg text-slate-800">
                                    <span>Total Amount</span>
                                    <span>${(Math.max(0, totalPrice - 10)).toFixed(2)}</span>
                                </div>
                            </div>
                            <p className="text-green-600 font-bold text-xs">You will save $10 on this order</p>

                            <div className="mt-8 flex items-center justify-center gap-2 p-3 bg-slate-50 rounded border border-slate-100 text-xs text-slate-400">
                                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                                    <Check className="w-4 h-4" />
                                </div>
                                Safe and Secure Payments. 100% Authentic products.
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Checkout;
