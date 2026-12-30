import { useState, useEffect, useRef, memo } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Typewriter } from 'react-simple-typewriter';
import { BiRightArrowAlt } from 'react-icons/bi';
import * as THREE from 'three';

import vertex from '../../../shaders/vertex.glsl';
import fragment from '../../../shaders/fragment.glsl';

import heroImage1 from '../../assets/images/timetable_hero_image1.png';
import heroImage2 from '../../assets/images/timetable_hero_image2.png';
import heroImage3 from '../../assets/images/timetable_hero_image3.webp';
import heroImage4 from '../../assets/images/timetable_hero_image4.avif';
import heroImage5 from '../../assets/images/timetable_hero_image5.avif';
import heroImage6 from '../../assets/images/timetable_hero_image6.avif';
import heroImage7 from '../../assets/images/timetable_hero_image7.avif';
import { makeSelectUser } from '../../store/selectors';

const Hero = () => {
    const user = useSelector(makeSelectUser);
    const images = [
        heroImage1,
        heroImage2,
        heroImage3,
        heroImage4,
        heroImage5,
        heroImage6,
        heroImage7
    ];
    const [currentIndex, setCurrentIndex] = useState(0);
    const containerRef = useRef(null);
    const rendererRef = useRef(null);
    const sceneRef = useRef(null);
    const cameraRef = useRef(null);
    const materialRef = useRef(null);
    const clock = new THREE.Clock();

    useEffect(() => {
        const container = containerRef.current;
        const width = container.clientWidth;
        const height = container.clientHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, width / height, 100, 2000);
        camera.position.z = 200;
        sceneRef.current = scene;
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        const textureLoader = new THREE.TextureLoader();
        const textures = images.map(src => textureLoader.load(src));

        const uniforms = {
            uTime: { value: 0 },
            uTimeline: { value: 0 },
            uStartIndex: { value: 0 },
            uEndIndex: { value: 1 },
            uImage1: { value: textures[0] },
            uImage2: { value: textures[1] },
            uImage3: { value: textures[2] },
            uImage4: { value: textures[3] },
            uImage5: { value: textures[4] },
            uImage6: { value: textures[5] },
            uImage7: { value: textures[6] },
        };

        const material = new THREE.ShaderMaterial({
            uniforms,
            vertexShader: vertex,
            fragmentShader: fragment,
            transparent: true,
        });
        materialRef.current = material;

        const geometry = new THREE.PlaneGeometry(width, height);
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const animate = () => {
            const delta = clock.getDelta();
            if (materialRef.current) {
                materialRef.current.uniforms.uTime.value += delta;
            }
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };
        animate();

        const handleResize = () => {
            const newWidth = container.clientWidth;
            const newHeight = container.clientHeight;
            renderer.setSize(newWidth, newHeight);
            camera.aspect = newWidth / newHeight;
            camera.updateProjectionMatrix();
        };
        window.addEventListener('resize', handleResize);
        handleResize(); 

        return () => {
            container.removeChild(renderer.domElement);
            window.removeEventListener('resize', handleResize);
        };
    }, [images]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % images.length);
        }, 7500);

        return () => clearInterval(interval);
    }, [images.length]);

    useEffect(() => {
        if (materialRef.current) {
            materialRef.current.uniforms.uStartIndex.value = currentIndex;
            materialRef.current.uniforms.uEndIndex.value = (currentIndex + 1) % images.length;
        }
    }, [currentIndex]);

    return (
        <section className="relative bg-gray-100 dark:bg-gray-900 min-h-screen flex items-center justify-center">
            <div
                className="absolute inset-0 w-full h-full z-0 canvas"
                ref={containerRef}
            />
            <div className="relative z-10 bg-[rgba(0,0,0,.75)] w-full h-screen flex justify-center items-center">
                <div className="text-center lg:w-2/3 px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
                    <h1 className="heroHeader text-4xl lg:text-6xl font-bold great-vibes-regular text-white leading-tight mb-4">
                        <Typewriter
                            words={[
                                'Simplify Your Timetable Management',
                                'Streamline Your Scheduling Process',
                                'Optimize Your Academic Planning'
                            ]}
                            loop={true}
                            cursor
                            cursorStyle="|"
                            typeSpeed={70}
                            deleteSpeed={70}
                            delaySpeed={1000}
                        />
                    </h1>
                    <div className="heroHeader1 mt-4 text-lg lg:text-xl text-white bg-clip-text bg-gradient-to-r from-indigo-400 roboto-thin via-pink-500 to-red-500">
                        <Typewriter
                            words={[
                                'Easily create detailed and organized timetables',
                                'Manage your schedules efficiently and effectively',
                                'Share your timetables with colleagues and students',
                                'Ensure everyone stays on the same page',
                                'Save time and reduce stress with our tools'
                            ]}
                            loop={true}
                            cursor
                            cursorStyle="_"
                            typeSpeed={70}
                            deleteSpeed={70}
                            delaySpeed={1000}
                        />
                    </div>
                    {!user?.name && (
                        <Link
                            to="/getStarted"
                            className="relative mt-8 inline-block text-lg font-semibold text-slate-950 px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 focus:scale-105 overflow-hidden bg-gradient-to-tr from-cyan-400 via-white to-cyan-300"
                        >
                            <span className="absolute inset-0 bg-gradient-to-br from-pink-600 via-purple-600 to-red-800 rounded-full opacity-75 group-hover:opacity-100 transition-opacity duration-300"></span>
                            <span className="absolute inset-0 bg-gradient-to-br from-pink-600 via-purple-600 to-red-800 rounded-full blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></span>
                            <span className="relative z-10 flex items-center justify-center">
                                Get Started <BiRightArrowAlt className="ml-2 text-3xl animate-bounce" />
                            </span>
                        </Link>
                    )}
                </div>
            </div>
        </section>
    );
};

export default memo(Hero);
