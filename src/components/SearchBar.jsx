import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SearchBar() {
    return (
        <div className="bg-gray-100 p-4 rounded-2xl flex flex-wrap gap-4 items-center justify-between mx-10 shadow">

            <Input placeholder="Check Available" className="w-[200px]" />

            <Input placeholder="Person" className="w-[150px]" />

            <Input placeholder="Select Location" className="w-[200px]" />

            <Button className="bg-blue-600 hover:bg-blue-700">
                Search
            </Button>
        </div>
    );
}