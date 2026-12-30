import * as THREE from "three";
import { useRef, useEffect, useState } from "react";
import { useLoader, useFrame } from "@react-three/fiber";
import { Plane } from "@react-three/drei";
import { TextureLoader } from "three";

// Import optimized images
import i1 from "../../assets/images/timetable_hero_image1.png";
import i2 from "../../assets/images/timetable_hero_image2.png";
import i3 from "../../assets/images/timetable_hero_image3.webp";
import i4 from "../../assets/images/timetable_hero_image4.avif";
import i5 from "../../assets/images/timetable_hero_image5.avif";
import i6 from "../../assets/images/timetable_hero_image6.avif";
import i7 from "../../assets/images/timetable_hero_image7.avif";

// Shaders
import vertexShader from "../../../shaders/vertex.glsl";
import fragmentShader from "../../../shaders/fragment.glsl";

const WavyImage = () => {
    const materialRefs = useRef([]);
    const [texturesLoaded, setTexturesLoaded] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Load optimized images using TextureLoader
    const [image1, image2, image3, image4, image5, image6, image7] = useLoader(TextureLoader, [
        i1, i2, i3, i4, i5, i6, i7,
    ]);

    const images = [image1, image2, image3, image4, image5, image6, image7];

    // Ensure all textures are fully loaded before starting the transition effect
    useEffect(() => {
        const allLoaded = images.every((img) => img?.image?.complete);
        if (allLoaded) {
            setTexturesLoaded(true);
        }
    }, [images]);

    // Auto-update the current image every 3 seconds (carousel effect)
    useEffect(() => {
        if (texturesLoaded) {
            const interval = setInterval(() => {
                setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
            }, 3000);
            return () => clearInterval(interval);
        }
    }, [texturesLoaded, images.length]);

    // Update shader uniforms using useFrame
    useFrame(({ clock }) => {
        if (texturesLoaded) {
            const elapsedTime = clock.getElapsedTime();

            // Update uniforms for all planes
            materialRefs.current.forEach((materialRef, index) => {
                if (materialRef) {
                    const nextIndex = (index + currentImageIndex) % images.length;
                    materialRef.uniforms.uTime.value = elapsedTime;
                    materialRef.uniforms.uStartIndex.value = currentImageIndex;
                    materialRef.uniforms.uEndIndex.value = nextIndex;

                    // Use different timelines for each plane to create a staggered effect
                    const timelineOffset = index * 0.5; // Offset for staggered timing
                    materialRef.uniforms.uTimeline.value = ((elapsedTime + timelineOffset) % 3) / 3; // Resets every 3 seconds
                }
            });
        }
    });

    // Clean up textures when unmounting
    useEffect(() => {
        return () => {
            images.forEach((image) => image.dispose && image.dispose());
        };
    }, [images]);

    return (
        <>
            {texturesLoaded && images.map((image, index) => (
                <Plane key={index} args={[6.5, 4.5]} position={[0, 0, index * 0.01]}>
                    <shaderMaterial
                        ref={(el) => (materialRefs.current[index] = el)}
                        vertexShader={vertexShader}
                        fragmentShader={fragmentShader}
                        uniforms={{
                            uTime: { value: 0 },
                            uTimeline: { value: 0 },
                            uImage1: { value: image1 },
                            uImage2: { value: image2 },
                            uImage3: { value: image3 },
                            uImage4: { value: image4 },
                            uImage5: { value: image5 },
                            uImage6: { value: image6 },
                            uImage7: { value: image7 },
                            uStartIndex: { value: currentImageIndex },
                            uEndIndex: { value: (currentImageIndex + 1) % images.length },
                            resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
                        }}
                        transparent
                    />
                </Plane>
            ))}
        </>
    );
};

export default WavyImage;
