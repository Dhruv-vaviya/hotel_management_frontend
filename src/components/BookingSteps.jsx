export default function BookingSteps({ step }) {
    return (
        <div className="flex items-center gap-4 mb-8">

            {[1, 2, 3].map((s) => (
                <div
                    key={s}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm
                    ${
                        step > s
                            ? "bg-green-500 text-white"
                            : step === s
                            ? "bg-blue-600 text-white"
                            : "bg-gray-200 text-gray-500"
                    }`}
                >
                    {step > s ? "✓" : s}
                </div>
            ))}

        </div>
    );
}