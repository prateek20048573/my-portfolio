"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Overlay from "./Overlay";
import Image from "next/image";

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Create a much cooler, pronounced animation effect as we scroll down
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.1]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8], [1, 0.5, 0]);
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const filter = useTransform(scrollYProgress, [0, 0.8], ["blur(0px)", "blur(20px)"]);

    return (
        <div ref={containerRef} className="h-[250vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
                <motion.div 
                    style={{ scale, opacity, y, filter }} 
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src="/me.jpeg"
                        alt="Prateek Chawla Background"
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                </motion.div>
                <Overlay scrollYProgress={scrollYProgress} />
            </div>
        </div>
    );
}
