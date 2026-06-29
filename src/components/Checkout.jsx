import React, { useState } from 'react';

const Checkout = ({ items, onBack, onSuccess }) => {
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');

  
  const totalPayment = items.reduce((sum, item) => sum + item.price, 0);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) {
      return alert('Mohon isi alamat pengiriman dengan lengkap!');
    }
    if (!paymentMethod) {
      return alert('Mohon pilih metode pembayaran!');
    }
    

    onSuccess();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-6 text-green-600 font-bold hover:text-green-800 flex items-center gap-2"
        >
          <span>&larr;</span> Kembali ke Belanja
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Kolom Kiri: Form Alamat & Pembayaran */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-4">📍 Alamat Pengiriman</h2>
              <textarea 
                rows="4"
                placeholder="Masukkan alamat lengkap (Nama Jalan, RT/RW, Desa, Kecamatan, Kota/Kabupaten, Kode Pos)"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:outline-none resize-none"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              ></textarea>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-4">💳 Metode Pembayaran</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Banking / Transfer Bank', 'QRIS', 'E-Wallet (OVO/Dana/GoPay)', 'COD (Cash on Delivery)'].map((method) => (
                  <label 
                    key={method} 
                    className={`border p-4 rounded-lg cursor-pointer flex items-center gap-3 transition-all
                      ${paymentMethod === method ? 'border-green-600 bg-green-50' : 'border-gray-200 hover:border-green-300'}
                    `}
                  >
                    <input 
                      type="radio" 
                      name="payment" 
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-green-600 focus:ring-green-500 w-5 h-5"
                    />
                    <span className="font-medium text-gray-700">{method}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Ringkasan Pesanan */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">🛒 Ringkasan Pesanan</h2>
            
            <div className="space-y-4 max-h-60 overflow-y-auto mb-4 pr-2">
              {items.map((item, index) => (
                <div key={index} className="flex justify-between items-center border-b pb-2">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-700 line-clamp-1">{item.title}</span>
                    <span className="text-xs text-gray-500">1 x Rp {item.price.toLocaleString('id-ID')}</span>
                  </div>
                  <span className="font-bold text-green-600 text-sm">
                    Rp {item.price.toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>Rp {totalPayment.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Ongkos Kirim</span>
                <span>Gratis</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-gray-800 mt-2">
                <span>Total Bayar</span>
                <span className="text-green-600">Rp {totalPayment.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckoutSubmit}
              className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 active:scale-95 transition-all"
            >
              Bayar Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;