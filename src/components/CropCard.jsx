const CropCard = ({ crop, image, price, distributor, location, source }) => {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden">
      <div className="relative h-48 bg-gray-100 overflow-hidden">
        <img
          src={image || 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&h=300&fit=crop'}
          alt={crop}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 bg-white/80 text-xs text-gray-800 px-2 py-1 rounded-md font-semibold">
          {source === 'requirement' ? 'Request' : 'Market'}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-800">{crop}</h3>
          <div className="text-sm text-gray-600">₹{price}</div>
        </div>

        <div className="mt-2 text-sm text-gray-600">
          <p className="font-medium">📦 {distributor}</p>
          <p className="text-gray-500">📍 {location}</p>
        </div>
      </div>
    </div>
  );
};

export default CropCard;
