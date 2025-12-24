"use client";

import * as THREE from "three";
import { useEffect, useRef, useState, useMemo } from "react";
import { Canvas, extend, useThree, useFrame } from "@react-three/fiber";
import {
    useTexture,
    Environment,
    Lightformer,
    RoundedBox,
    MeshTransmissionMaterial,
} from "@react-three/drei";
import {
    Physics,
    RigidBody,
    useSphericalJoint,
    RapierRigidBody,
    CuboidCollider,
    BallCollider,
} from "@react-three/rapier";

extend({ PlaneGeometry: THREE.PlaneGeometry });

export default function IDCard() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <Canvas
                gl={{ alpha: true, antialias: true }}
                camera={{ position: [0, 0, 13], fov: 25 }}
                dpr={[1, 2]}
                className="w-full h-full bg-transparent pointer-events-auto"
            >
                <ambientLight intensity={1.2} /> {/* Increased Light */}
                <Environment blur={0.8} background={false} preset="city">
                    {/* Custom Lighting Rig for "Sparkle" */}
                    <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={[10, 10, 1]} />
                    <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={[10, 10, 1]} />
                    <group rotation={[Math.PI / 2, 1, 0]}>
                        <Lightformer x={10} y={10} scale={10} intensity={2} />
                        <Lightformer x={-10} y={10} scale={10} intensity={2} />
                        <Lightformer x={-10} y={-10} scale={10} intensity={2} />
                        <Lightformer x={10} y={-10} scale={10} intensity={2} />
                    </group>
                </Environment>
                <Physics gravity={[0, -40, 0]} timeStep={1 / 60}>
                    <Band />
                </Physics>
            </Canvas>
        </div>
    );
}

function Band() {
    const texture = useTexture("/badge.jpg");
    texture.anisotropy = 16;
    texture.colorSpace = THREE.SRGBColorSpace;

    const { width, height } = useThree((state) => state.viewport);
    const fixed = useRef<RapierRigidBody>(null);
    const j1 = useRef<RapierRigidBody>(null);
    const j2 = useRef<RapierRigidBody>(null);
    const j3 = useRef<RapierRigidBody>(null);
    const card = useRef<RapierRigidBody>(null);

    // Rope Visualization (Using Raw Mesh for Solid Look)
    const ropeRef = useRef<THREE.Line>(null);
    const curve = useMemo(
        () =>
            new THREE.CatmullRomCurve3([
                new THREE.Vector3(),
                new THREE.Vector3(),
                new THREE.Vector3(),
                new THREE.Vector3(),
            ]),
        []
    );

    const [dragged, drag] = useState<THREE.Vector3 | false>(false);
    const vec = new THREE.Vector3();
    const dir = new THREE.Vector3();

    // Joints
    useSphericalJoint(fixed, j1, [[0, 0, 0], [0, 0, 0]]);
    useSphericalJoint(j1, j2, [[0, 0, 0], [0, 0, 0]]);
    useSphericalJoint(j2, j3, [[0, 0, 0], [0, 0, 0]]);
    useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.45, 0]]);

    useFrame((state, delta) => {
        if (dragged) {
            vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
            dir.copy(vec).sub(card.current!.translation());
            card.current!.applyImpulse(dir.multiplyScalar(delta * 20), true);
        }

        if (fixed.current && j1.current && j2.current && j3.current && card.current) {
            const p0 = fixed.current.translation();
            const p1 = j1.current.translation();
            const p2 = j2.current.translation();
            const p3 = j3.current.translation();
            const cardPos = card.current.translation();
            const cardRot = card.current.rotation();
            const p4 = new THREE.Vector3(0, 1.45, 0).applyQuaternion(cardRot).add(cardPos);

            curve.points[0].copy(p0);
            curve.points[1].copy(p1);
            curve.points[2].copy(p2);
            curve.points[3].copy(p4);

            // Update rope geometry
            if (ropeRef.current) {
                const points = curve.getPoints(32);
                ropeRef.current.geometry.setFromPoints(points);
            }
        }
    });

    const segmentProps = {
        type: "dynamic" as const,
        linearDamping: 2,
        angularDamping: 2,
        colliders: false as const,
        mass: 0.1,
    };

    return (
        <>
            <group position={[0, 4, 0]}>
                <RigidBody ref={fixed} type="fixed" colliders={false} />
                <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}><BallCollider args={[0.05]} /></RigidBody>
                <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}><BallCollider args={[0.05]} /></RigidBody>
                <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}><BallCollider args={[0.05]} /></RigidBody>

                <RigidBody
                    ref={card}
                    position={[2, 0, 0]}
                    type="dynamic"
                    linearDamping={0.8}
                    angularDamping={0.8}
                    colliders={false}
                    onPointerDown={(e) => {
                        // @ts-expect-error r3f types
                        e.target.setPointerCapture(e.pointerId);
                        drag(new THREE.Vector3().copy(e.point).sub(vec.set(0, 0, 0)));
                    }}
                    onPointerUp={(e) => {
                        // @ts-expect-error r3f types
                        e.target.releasePointerCapture(e.pointerId);
                        drag(false);
                    }}
                >
                    <CuboidCollider args={[0.95, 1.45, 0.05]} />

                    <group>
                        {/* 1. The Clip (Black Metal Clamp) */}
                        <mesh position={[0, 1.45, 0]}>
                            <boxGeometry args={[0.35, 0.1, 0.05]} />
                            <meshStandardMaterial color="black" roughness={0.2} metalness={0.8} />
                        </mesh>
                        <mesh position={[0, 1.5, 0]}>
                            <cylinderGeometry args={[0.05, 0.05, 0.1]} />
                            <meshStandardMaterial color="black" roughness={0.2} metalness={0.8} />
                        </mesh>

                        {/* 2. The Glass Sleeve (Brighter) */}
                        <mesh>
                            <RoundedBox args={[1.9, 2.9, 0.04]} radius={0.1}>
                                <MeshTransmissionMaterial
                                    backside
                                    backsideThickness={1}
                                    thickness={0.02}      // Reduced thickness for clarity
                                    chromaticAberration={0.02} // Reduced chromatic aberration
                                    anisotropy={1}
                                    distortion={0.1}
                                    distortionScale={0.1}
                                    temporalDistortion={0}
                                    ior={1.5}
                                    transmission={1}      // 100% transmission
                                    roughness={0}         // 0 Roughness for perfect glass
                                    metalness={0}
                                    color="#ffffff"
                                    envMapIntensity={3}   // Brighter reflections
                                />
                            </RoundedBox>
                        </mesh>

                        {/* 3. The Card Inside (White & Bright) */}
                        <mesh position={[0, 0, 0]}>
                            <planeGeometry args={[1.8, 2.8]} />
                            <meshBasicMaterial
                                map={texture}
                                side={THREE.DoubleSide}
                                transparent={false}
                                toneMapped={false} // KEY: Makes it ignore lighting dimming
                            />
                        </mesh>
                    </group>
                </RigidBody>
            </group>

            {/* The Solid Lanyard Line */}
            <line ref={ropeRef}>
                <bufferGeometry />
                <lineBasicMaterial color="white" linewidth={3} />
            </line>
        </>
    );
}