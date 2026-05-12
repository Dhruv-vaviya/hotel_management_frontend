import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import Properties from "../components/Properties";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <div className="bg-gray-50 min-h-screen">
            <Hero />
            <SearchBar />
            <Properties />
        </div>
    );
}