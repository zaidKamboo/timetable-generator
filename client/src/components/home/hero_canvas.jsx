import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import WavyImage from "./wavy_image";
import { Environment, Preload } from "@react-three/drei";

const HeroCanvas = () => {
    return (
        <Canvas
            shadows
            dpr={[1, 2]} // Balance performance and quality
            camera={{ position: [0, 0, 2], fov: 75 }}
            className="w-full h-full">
            <ambientLight intensity={0.5} />
            <Suspense fallback={null}>
                <WavyImage />
                <Environment preset="sunset" />
            </Suspense>
            <Preload all />
        </Canvas>
    );
};

export default HeroCanvas;
