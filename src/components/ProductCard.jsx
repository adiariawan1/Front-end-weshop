const ProductCard = ({ product, onAdd, onLike, isLiked, onBuyNow }) => { // Tambahkan onBuyNow
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col">
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-800 mb-1">{product.title}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>
        
        <div className="text-green-600 font-extrabold text-xl mb-1">
          Rp {product.price.toLocaleString('id-ID')}
        </div>
        <div className="text-xs text-red-500 font-medium mb-4 italic">
          Sisa stok: {product.stock}
        </div>
        
        <div className="flex flex-col gap-2 mt-auto">
          <div className="flex gap-2">
            <button 
              onClick={() => onLike(product.id)}
              className={`w-12 py-2 rounded-lg border-2 transition font-bold text-lg flex items-center justify-center
              ${isLiked ? 'bg-red-50 border-red-500 text-red-500' : 'bg-white border-gray-200 text-gray-400 hover:border-red-300'}`}
            >
              {isLiked ? '❤️' : '🤍'}
            </button>
            <button 
              onClick={() => onAdd(product)}
              className="flex-1 bg-green-100 text-green-700 border border-green-600 py-2 rounded-lg font-bold hover:bg-green-200 active:scale-95 transition"
            >
              + Keranjang
            </button>
          </div>
          
          {/* Eksekusi onBuyNow di sini */}
          <button 
            onClick={() => onBuyNow(product)} 
            className="w-full bg-green-600 text-white py-2.5 rounded-lg font-bold hover:bg-green-700 active:scale-95 transition"
          >
            Beli Sekarang
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;