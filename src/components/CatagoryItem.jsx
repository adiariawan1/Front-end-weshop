const CategoryItem = ({ category, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all w-28 h-28 cursor-pointer
    ${isActive 
      ? 'bg-green-600 border-green-600 text-white shadow-lg transform scale-105' 
      : 'bg-white border-gray-200 text-gray-500 hover:border-green-400 hover:text-green-500 hover:shadow-md'
    }`}
  >
    <span className="text-3xl mb-2">{category.icon}</span>
    <span className="text-sm font-bold text-center">{category.name}</span>
  </button>
);

export default CategoryItem;