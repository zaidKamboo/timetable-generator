import { useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom, Glitch } from "@react-three/postprocessing";

const CylinderScene = ({ scrollProgress, onTopOfCylinder }) => {
    // const texture = useTexture("hero_texture.PNG");
    const texture = useTexture("hero_texture2.png");
    const particleTexture = useTexture("favicon.png");
    const cylinderRef = useRef();
    const { camera, size } = useThree();
    const [insideCylinder, setInsideCylinder] = useState(false);
    const particleRef = useRef();
    const particleCount = 2000;

    const particles = useMemo(() => {
        const particlesArray = new Float32Array(particleCount * 3);
        const velocitiesArray = new Float32Array(particleCount);
        const colorsArray = new Float32Array(particleCount * 3);  

        const randomColor = (index) => {

            const colorChoices = [
                [1, 0.1, 0.1],
                [0.1, 1, 0.1],
                [0.1, 0.7, 1],
                [0.1, 0.9, 0.8],
                [1, 0.7, 0.2], 
            ];
            const selectedColor = colorChoices[Math.floor(Math.random() * colorChoices.length)];


            colorsArray[index * 3] = selectedColor[0];
            colorsArray[index * 3 + 1] = selectedColor[1];
            colorsArray[index * 3 + 2] = selectedColor[2];
        };

        for (let i = 0; i < particleCount; i++) {
            particlesArray[i * 3] = (Math.random() - 0.5) * 6;  
            particlesArray[i * 3 + 1] = (Math.random() - 0.5) * 6;
            particlesArray[i * 3 + 2] = (Math.random() - 0.5) * 6;
            velocitiesArray[i] = Math.random() * 0.05 + 0.05;  

            randomColor(i);  
        }

        return { particlesArray, velocitiesArray, colorsArray };
    }, [particleCount]);

    const startTimeRef = useRef(null);
    if (startTimeRef.current === null) {
        startTimeRef.current = Date.now();
    }

    useFrame(() => {
        const elapsedTime = (Date.now() - startTimeRef.current) / 1000;


        const rotationSpeedY = elapsedTime < 3 ? 0.1 : 0.025;
        if (cylinderRef.current) {
            cylinderRef.current.rotation.y += rotationSpeedY;
        }


        const baseFov = size.width > 768 ? 30 : 50;
        const minFov = 20;
        const fov = THREE.MathUtils.lerp(baseFov, minFov, scrollProgress);
        camera.fov = fov;
        camera.updateProjectionMatrix();


        const curveFactor = Math.sin(scrollProgress * Math.PI);
        const targetY = curveFactor * 5;
        const minZ = 1;
        const maxZ = 5;
        const targetZ = insideCylinder
            ? Math.max(maxZ - scrollProgress * 10 - 0.1, -1)
            : THREE.MathUtils.lerp(maxZ, minZ, scrollProgress);

        const cameraX = Math.sin(scrollProgress * Math.PI * 2) * 2;
        const cameraY = targetY;
        const cameraZ = targetZ;

        camera.position.set(cameraX, cameraY, cameraZ);
        camera.lookAt(0, 0, 0);

        if (camera.position.y >= 0.5) {
            onTopOfCylinder(true);
            setInsideCylinder(true);
        } else {
            onTopOfCylinder(false);
        }


        if (particleRef.current) {
            const particlePositions = particleRef.current.geometry.attributes.position.array;
            const velocities = particles.velocitiesArray;

            for (let i = 0; i < particleCount; i++) {

                particlePositions[i * 3 + 1] += velocities[i] * scrollProgress * 6;
                if (particlePositions[i * 3 + 1] > 6) {
                    particlePositions[i * 3 + 1] = -6;
                }


                particlePositions[i * 3] += (Math.random() - 0.5) * 0.02;  
                particlePositions[i * 3 + 2] += (Math.random() - 0.5) * 0.02;
            }

            particleRef.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    const lights = useMemo(() => (
        <>
            <ambientLight intensity={0.8} color="#ffcc99" />

            <directionalLight
                position={[5, 5, 5]}
                intensity={2.5}  
                color="#ffffff"
                castShadow
                shadow-mapSize-width={4096}
                shadow-mapSize-height={4096}
                shadow-camera-far={50}
                shadow-camera-left={-10}
                shadow-camera-right={10}
                shadow-camera-top={10}
                shadow-camera-bottom={-10}
            />
        </>
    ), []);

    return (
        <>
            {lights}

            <mesh ref={cylinderRef} castShadow receiveShadow>
                <cylinderGeometry args={[1, 1, 1, 60, 60, true]} />
                <meshStandardMaterial
                    map={texture}
                    bumpMap={texture}
                    displacementMap={texture}
                    displacementScale={0.1}
                    transparent
                    alphaTest={0.1}
                    side={THREE.DoubleSide}
                    castShadow
                    receiveShadow
                />
            </mesh>

            <points ref={particleRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={particleCount}
                        array={particles.particlesArray}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="attributes-color"
                        count={particleCount}
                        array={particles.colorsArray}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.05}
                    map={particleTexture}
                    transparent
                    opacity={Math.min(scrollProgress * 2, 1)}
                    sizeAttenuation
                    vertexColors 
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </points>

            <EffectComposer>
                <Bloom
                    luminanceThreshold={0.2}
                    luminanceSmoothing={0.0}
                    intensity={2.0}  
                    kernelSize={4}
                />
                <Glitch delay={[2.5, 3.5]} duration={[0.5, 1]} />
            </EffectComposer>
        </>
    );
};

export default CylinderScene;
