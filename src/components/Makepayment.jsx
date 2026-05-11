import axios from 'axios';
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Loader from './Loader';
import Orderchat from './Orderchat';

const Makepayment = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const img_url = "https://mutukuryan.alwaysdata.net/static/images/";

    const { product, cart, total } = location.state || {};
    const isCartCheckout = cart && cart.length > 0;
    const totalAmount = isCartCheckout ? total : product?.product_cost;

    const [number, setNumber] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [orderRef] = useState(() => `ORD-${Date.now()}`);

    // Location states
    const [userLocation, setUserLocation] = useState(null);
    const [locationLoading, setLocationLoading] = useState(false);
    const [locationError, setLocationError] = useState("");
    const [locationShared, setLocationShared] = useState(false);

    // Get user location
    const shareLocation = () => {
        if (!navigator.geolocation) {
            setLocationError("Geolocation is not supported by your browser.");
            return;
        }
        setLocationLoading(true);
        setLocationError("");
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const coords = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };
                setUserLocation(coords);
                setLocationLoading(false);
                setLocationShared(true);
            },
            (err) => {
                setLocationLoading(false);
                setLocationError("Unable to retrieve your location. Please allow location access.");
            }
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!locationShared) {
            alert("Please share your delivery location before making payment.");
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("phone", number);
            formData.append("amount", totalAmount);

            if (userLocation) {
                formData.append("latitude", userLocation.latitude);
                formData.append("longitude", userLocation.longitude);
            }

            const response = await axios.post(
                "https://mutukuryan.alwaysdata.net/api/mpesa_payment",
                formData
            );

            setLoading(false);
            setSuccess(response.data.message);
            setPaymentSuccess(true);

        } catch (error) {
            setLoading(false);
            setError(error.message);
        }
    }

    return (
        <div className='container mt-4 pb-5'>
            <h1 className='text-success mb-4'>Make Payment — Lipa Na M-Pesa</h1>

            <button
                className='btn btn-primary mb-4'
                onClick={() => navigate(-1)}>
                ← Back
            </button>

            <div className="row">

                {/* Left Side - Order Summary */}
                <div className="col-md-7">
                    <div className="card shadow p-4 mb-4">
                        <h4 className="text-info mb-3">Order Summary</h4>

                        {isCartCheckout ? (
                            <>
                                {cart.map(item => (
                                    <div key={item.cartId} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                                        <img
                                            src={img_url + item.product_photo}
                                            alt={item.product_name}
                                            style={{
                                                width: '80px',
                                                height: '80px',
                                                objectFit: 'cover',
                                                borderRadius: '6px',
                                                marginRight: '1rem'
                                            }}
                                        />
                                        <div className="flex-grow-1">
                                            <h6 className="text-dark mb-1">{item.product_name}</h6>
                                            <small className="text-muted">
                                                {item.category?.replace(/_/g, ' ')}
                                            </small>
                                            <p className="text-warning mb-0">
                                                Ksh {Number(item.product_cost).toLocaleString()} × {item.quantity}
                                            </p>
                                        </div>
                                        <div>
                                            <strong className="text-success">
                                                Ksh {(Number(item.product_cost) * item.quantity).toLocaleString()}
                                            </strong>
                                        </div>
                                    </div>
                                ))}
                                <div className="d-flex justify-content-between align-items-center mt-3">
                                    <h5 className="text-dark">Total Amount:</h5>
                                    <h4 className="text-warning">
                                        Ksh {Number(total).toLocaleString()}
                                    </h4>
                                </div>
                            </>
                        ) : (
                            product && (
                                <div className="d-flex align-items-center">
                                    <img
                                        src={img_url + product.product_photo}
                                        alt={product.product_name}
                                        style={{
                                            width: '120px',
                                            height: '120px',
                                            objectFit: 'cover',
                                            borderRadius: '8px',
                                            marginRight: '1.5rem'
                                        }}
                                    />
                                    <div>
                                        <h4 className="text-info">{product.product_name}</h4>
                                        <p className="text-dark">{product.product_description}</p>
                                        <h4 className="text-warning">
                                            Ksh {Number(product.product_cost).toLocaleString()}
                                        </h4>
                                    </div>
                                </div>
                            )
                        )}
                    </div>

                    {/* Location Sharing Card */}
                    <div className="card shadow p-4">
                        <h4 className="text-info mb-3">📍 Delivery Location</h4>
                        <p className="text-muted" style={{ fontSize: '13px' }}>
                            Share your location so we know where to deliver your order.
                        </p>

                        {!locationShared ? (
                            <>
                                <button
                                    className="btn btn-outline-primary w-100 mb-2"
                                    onClick={shareLocation}
                                    disabled={locationLoading}>
                                    {locationLoading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Getting your location...
                                        </>
                                    ) : (
                                        '📍 Share My Location'
                                    )}
                                </button>
                                {locationError && (
                                    <p className="text-danger mt-2" style={{ fontSize: '13px' }}>
                                        {locationError}
                                    </p>
                                )}
                            </>
                        ) : (
                            <>
                                <div className="alert alert-success d-flex align-items-center" role="alert">
                                    <span className="me-2">✅</span>
                                    <div>
                                        <strong>Location shared successfully!</strong>
                                        <p className="mb-0" style={{ fontSize: '12px' }}>
                                            Lat: {userLocation.latitude.toFixed(6)},
                                            Lng: {userLocation.longitude.toFixed(6)}
                                        </p>
                                    </div>
                                </div>

                                <iframe
                                    title="delivery-location"
                                    width="100%"
                                    height="200"
                                    style={{ border: 'none', borderRadius: '8px' }}
                                    src={`https://maps.google.com/maps?q=${userLocation.latitude},${userLocation.longitude}&z=15&output=embed`}>
                                </iframe>

                                <button
                                    className="btn btn-outline-secondary btn-sm mt-2"
                                    onClick={() => {
                                        setLocationShared(false);
                                        setUserLocation(null);
                                    }}>
                                    Change Location
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* Right Side - Payment Form */}
                <div className="col-md-5">
                    <div className="card shadow p-4">
                        <h4 className="text-info mb-3">💳 Pay via M-Pesa</h4>

                        {loading && <Loader />}
                        <h5 className='text-success'>{success}</h5>
                        <h6 className='text-danger'>{error}</h6>

                        <div className="mb-3 p-3 bg-light rounded">
                            <p className="mb-1 text-muted" style={{ fontSize: '12px' }}>TOTAL TO PAY</p>
                            <h3 className="text-warning mb-0">
                                Ksh {Number(totalAmount).toLocaleString()}
                            </h3>
                        </div>

                        {/* Order Reference */}
                        <div className="mb-3 p-2 rounded" style={{ background: '#f8f9fa' }}>
                            <p className="mb-0" style={{ fontSize: '11px', color: '#6b5a45', letterSpacing: '1px' }}>
                                ORDER REFERENCE: <strong>{orderRef}</strong>
                            </p>
                        </div>

                        {/* Location Status */}
                        <div className={`mb-3 p-2 rounded d-flex align-items-center gap-2 ${locationShared ? 'bg-success bg-opacity-10' : 'bg-warning bg-opacity-10'}`}>
                            <span>{locationShared ? '✅' : '⚠️'}</span>
                            <small className={locationShared ? 'text-success' : 'text-warning'}>
                                {locationShared
                                    ? 'Delivery location confirmed'
                                    : 'Please share your delivery location first'}
                            </small>
                        </div>

                        {!paymentSuccess ? (
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label text-dark">
                                        M-Pesa Phone Number
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="254XXXXXXXXX"
                                        className="form-control"
                                        required
                                        value={number}
                                        onChange={(e) => setNumber(e.target.value)}
                                    />
                                    <small className="text-muted">
                                        Enter number starting with 254
                                    </small>
                                </div>

                                <input
                                    type="submit"
                                    value="💳 Make Payment"
                                    className="btn btn-success w-100"
                                    disabled={loading || !locationShared}
                                />

                                {!locationShared && (
                                    <small className="text-danger d-block text-center mt-2">
                                        Share your location to enable payment
                                    </small>
                                )}
                            </form>
                        ) : (
                            <div className="alert alert-success text-center">
                                <h6>🎉 Payment Initiated!</h6>
                                <p className="mb-0" style={{ fontSize: '12px' }}>
                                    Complete the M-Pesa prompt on your phone.
                                </p>
                            </div>
                        )}

                        <div className="mt-3 text-center">
                            <small className="text-muted">
                                You will receive an M-Pesa prompt on your phone to complete payment.
                            </small>
                        </div>
                    </div>
                </div>

            </div>

            {/* Post Payment Chat */}
            {paymentSuccess && (
                <div className="row mt-4">
                    <div className="col-md-10 mx-auto">
                        <div className="alert alert-success text-center mb-3">
                            <h5>🎉 Order Confirmed! Reference: <strong>{orderRef}</strong></h5>
                            <p className="mb-0">
                                Complete the M-Pesa prompt on your phone. 
                                Chat with us below for any questions about your order!
                            </p>
                        </div>
                        <Orderchat
                            orderRef={orderRef}
                            buyerName="Customer"
                        />
                    </div>
                </div>
            )}

        </div>
    )
}

export default Makepayment;