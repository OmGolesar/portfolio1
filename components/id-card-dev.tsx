"use client";

import {
    Canvas,
    extend,
    useFrame,
    useThree,
} from "@react-three/fiber";
import {
    Physics,
    useSphericalJoint,
    RigidBody,
    RapierRigidBody,
    CuboidCollider,
    BallCollider,
} from "@react-three/rapier";
import {
    Environment,
    RenderTexture,
    Text,
    useTexture,
} from "@react-three/drei";
import { useRef, useMemo, useState, useEffect, RefObject } from "react";
import * as THREE from "three";

extend({ PlaneGeometry: THREE.PlaneGeometry });

export default function IDCard() {
    return (
        <div className="fixed inset-0 pointer-events-none z-50">
            <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [0, 0, 5.5], fov: 45 }} // Closer, tighter FOV
                gl={{ alpha: true, antialias: true }}
            >
                <ambientLight intensity={0.5} />
                <Environment preset="city" />
                <Physics gravity={[0, -40, 0]} interpolate timeStep={1 / 60}>
                    {/* The canvas needs to be interactive for dragging, even if div is pointer-events-none */}
                    {/* We handle this by making the parent div allow pointer events where the card is?
                Actually, R3F handles events on the canvas.
                But the parent div is fixed covering everything.
                We need pointer-events-none on parent, but pointer-events-auto on canvas?
                No, standard is transparent canvas overlay.
             */}
                    <Scene />
                </Physics>
            </Canvas>
        </div>
    );
}

function Scene() {
    const fixed = useRef<RapierRigidBody>(null!);
    const card = useRef<RapierRigidBody>(null!);
    const { width, height } = useThree((state) => state.viewport);

    // Dynamic Anchor Point based on Viewport
    // We want the card to hang from the top right quadrant
    // x: positive (right), y: positive (top)
    const anchorX = width / 2 - 1.5; // Offset from right edge
    const anchorY = height / 2 + 0.5; // Above the viewport top

    useSphericalJoint(fixed, card, [
        [0, 0, 0], // Anchor on fixed body
        [0, 1.45, 0], // Anchor on card (top middle)
    ]);

    return (
        <>
            {/* Fixed Anchor Point (Invisible) */}
            <RigidBody ref={fixed} type="fixed" position={[5, 5, 0]} colliders={false}>
                {/* Position needs to be calibrated to viewport */}
                <CuboidCollider args={[0.05, 0.05, 0.05]} />
            </RigidBody>

            {/* The Swinging Card */}
            <RigidBody
                ref={card}
                position={[3, 2, 0]} // Start near anchor
                linearDamping={0.5}
                angularDamping={0.5}
                colliders={false}
            >
                <CuboidCollider args={[0.9, 1.35, 0.05]} /> {/* Physics Shape - Match Vis */}
                <CardMesh />
            </RigidBody>

            {/* Mouse Interaction */}
            <MouseCollider />
            <Lanyard target={card} fixed={fixed} />
        </>
    );
}


function Lanyard({ target, fixed }: { target: RefObject<RapierRigidBody>, fixed: RefObject<RapierRigidBody> }) {
    const band = useRef<THREE.Line>(null!)
    const v1 = new THREE.Vector3()
    const v2 = new THREE.Vector3()
    const curve = useMemo(() => new THREE.CatmullRomCurve3([v1, v2]), [])

    useFrame(() => {
        if (!target.current || !fixed.current || !band.current) return;

        const fixPos = fixed.current.translation();
        const cardPos = target.current.translation();
        const cardRot = target.current.rotation();

        // Card anchor point (top middle)
        v2.set(0, 1.35, 0).applyQuaternion(cardRot).add(cardPos)
        v1.set(fixPos.x, fixPos.y, fixPos.z);

        // Simple straight line for now, but thicker and textured later
        // or a curve with control points influenced by gravity

        band.current.geometry.setFromPoints([v1, v2])
    })

    return (
        <line ref={band as any}>
            <bufferGeometry />
            <lineBasicMaterial color="white" linewidth={4} />
        </line>
    )
}

function CardMesh() {
    const texture = useTexture("/images/lanyard-dark.png") // We need to mock this or use procedural
    // For now procedural dark texture

    return (
        <group>
            {/* Card Body - Dark Theme */}
            <mesh castShadow receiveShadow>
                <boxGeometry args={[1.8, 2.7, 0.1]} />
                <meshPhysicalMaterial
                    color="#101010"
                    roughness={0.4}
                    metalness={0.1}
                    clearcoat={0.5}
                />
            </mesh>

            {/* Dynamic Content */}
            <mesh position={[0, 0, 0.06]}>
                <planeGeometry args={[1.7, 2.6]} />
                <meshBasicMaterial transparent toneMapped={false}>
                    <RenderTexture attach="map" anisotropy={16} width={512} height={800}>
                        <color attach="background" args={['#0a0a0a']} />

                        {/* Dark/Geometric Top Half */}
                        <group position={[0, 0, 0]}>
                            {/* Text: Design Technologist */}
                            <Text fontSize={0.18} color="#ffffff" anchorX="left" position={[-0.7, 0.9, 0]} font="Inter-Bold.ttf">
                                Design
                            </Text>
                            <Text fontSize={0.18} color="#666" anchorX="left" position={[-0.7, 0.7, 0]} font="Inter-Bold.ttf">
                                Technologist
                            </Text>

                            {/* Mock Photo Area */}
                            <mesh position={[0, 0.1, 0]}>
                                <planeGeometry args={[0.9, 1.1]} />
                                <meshBasicMaterial color="#333" />
                            </mesh>

                            {/* White Bottom Bar */}
                            <mesh position={[0, -0.9, -0.01]}>
                                <planeGeometry args={[2, 0.8]} />
                                <meshBasicMaterial color="#ffffff" />
                            </mesh>

                            {/* Name on White Bar */}
                            <Text fontSize={0.24} color="#000000" anchorX="left" position={[-0.7, -0.75, 0.01]} font="Inter-Bold.ttf">
                                WASSIM
                            </Text>
                            <Text fontSize={0.24} color="#000000" anchorX="left" position={[-0.7, -1.0, 0.01]} font="Inter-Bold.ttf">
                                GHARBI
                            </Text>
                        </group>
                    </RenderTexture>
                </meshBasicMaterial>
            </mesh>

            {/* Clip */}
            <mesh position={[0, 1.45, 0]}>
                <boxGeometry args={[0.4, 0.2, 0.12]} />
                <meshStandardMaterial color="#222" metalness={0.8} roughness={0.2} />
            </mesh>
        </group>
    )
}

function MouseCollider() {
    const { viewport } = useThree();
    const mouseRef = useRef<RapierRigidBody>(null);
    useFrame((state) => {
        if (!mouseRef.current) return;
        const x = (state.mouse.x * viewport.width) / 2;
        const y = (state.mouse.y * viewport.height) / 2;
        mouseRef.current.setNextKinematicTranslation({ x, y, z: 0 });
    })
    return (
        <RigidBody ref={mouseRef} type="kinematicPosition" colliders={false}>
            <BallCollider args={[0.5]} />
        </RigidBody>
    )
}
