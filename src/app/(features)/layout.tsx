import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/header/Navbar";
import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
        <Navbar />
        {children}
        <Footer />
        </>
    )
}