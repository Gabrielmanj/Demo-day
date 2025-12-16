import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { ProfileSection } from "@/components/ProfileSection";
import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";

const UserPage = () => {

    return (
        <main className="flex min-h-screen">
            <Sidebar />

            <section className="outlet flex-grow p-4 md:p-8">

                <ProfileSection />
            </section>
        </main>
    );
};

export default UserPage;