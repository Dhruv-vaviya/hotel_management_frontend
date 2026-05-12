export default function Topbar() {
    return (
        <div className="bg-white border-b px-6 py-4 flex justify-between items-center">

            {/* Left */}
            <div>
                <p className="text-sm text-gray-500">
                    Hello, Dhruv
                </p>
                <p className="text-xs text-gray-400">
                    Have a nice day
                </p>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-300 rounded-full" />
                <div>
                    <p className="text-sm font-medium">Dhruv Vaviya</p>
                    <p className="text-xs text-gray-400">Admin</p>
                </div>
            </div>
        </div>
    );
}