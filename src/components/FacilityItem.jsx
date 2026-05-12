function FacilityItem({ label, icon: Icon }) {
    return (
        // when screen is small, icons list in three columns, otherwise in two column
        <div className="flex items-center gap-2 text-sm text-gray-500">
            {Icon && <Icon className="w-5 h-5 text-gray-400" />}
            <span>{label}</span>
        </div>
    )
}

export default FacilityItem;