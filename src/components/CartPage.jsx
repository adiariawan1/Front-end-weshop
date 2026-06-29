import React from 'react';

const CartPage = ({ cart, onBack, onCheckout, onRemoveItem }) => {

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Tombol Kembali */}
        <button 
          onClick={onBack}
          className="mb-6 text-green-600 font-bold hover:text-green-800 flex items-center gap-2 transition"
        >
          <span>&larr;</span> Kembali Belanja
        </button>

        <h2 className="text-3xl font-black text-gray-800 mb-8">🛒 Keranjang Belanja</h2>

        {cart.length === 0 ? (
          /* Tampilan jika keranjang kosong */
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <span className="text-6xl block mb-4">🛒</span>
            <h3 className="text-xl font-bold text-gray-700 mb-2">Keranjangmu masih kosong</h3>
            <p className="text-gray-500 mb-6">Yuk, kembali ke katalog dan pilih produk favoritmu!</p>
            <button 
              onClick={onBack}
              className="bg-green-600 text-white font-bold px-6 py-2.5 rounded-lg hover:bg-green-700 transition"
            >
              Mulai Belanja
            </button>
          </div>
        ) : (
          /* Tampilan Utama Grid Halaman Keranjang */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* KOLOM KIRI: Daftar Item di Keranjang */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 transition hover:shadow-md"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-20 h-20 object-cover rounded-lg bg-gray-100 flex-shrink-0" 
                    />
                    <div>
                      <h4 className="font-bold text-lg text-gray-800 line-clamp-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm mb-1">{item.description.substring(0, 50)}...</p>
                      <p className="text-green-600 font-extrabold text-base">
                        Rp {item.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>

                  {/* Tombol Aksi Hapus Item */}
                  <button 
                    onClick={() => onRemoveItem(index)}
                    className="w-full sm:w-auto text-red-500 hover:text-red-700 border border-red-200 hover:bg-red-50 px-4 py-2 rounded-lg font-semibold text-sm transition text-center"
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit sticky top-24">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Ringkasan Belanja</h3>
              
              <div className="space-y-3 border-b pb-4 mb-4 text-gray-600">
                <div className="flex justify-between">
                  <span>Total Produk</span>
                  <span className="font-semibold text-gray-800">{cart.length} Barang</span>
                </div>
                <div className="flex justify-between">
                  <span>Ongkos Kirim</span>
                  <span className="text-green-600 font-medium">Gratis Ongkir</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-gray-700">Total Harga:</span>
                <span className="text-2xl font-black text-green-600">
                  Rp {totalPrice.toLocaleString('id-ID')}
                </span>
              </div>

              <button 
                onClick={onCheckout}
                className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 active:scale-95 transition-all text-center block"
              >
                Lanjut ke Checkout
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;