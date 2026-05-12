function TreasureCard({ title, location, badge, image }) {
    return (
        <div className="group relative cursor-pointer">
            <div className="overflow-hidden rounded-xl">
                <img
                    src={image}
                    alt={title}
                    className="h-32 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>
            {badge && (
                <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-md shadow-md">
                    Popular Choice
                </span>
            )}
            <h3 className="mt-2 text-sm font-semibold text-gray-800">{title}</h3>
            <p className="text-xs text-gray-500">{location}</p>
        </div>
    );
}

export default TreasureCard;