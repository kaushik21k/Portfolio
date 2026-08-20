"use client";

import * as THREE from "three";
import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF, useTexture, Text } from "@react-three/drei";
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";

extend({
  MeshLineGeometry,
  MeshLineMaterial,
});

const GLTF_PATH = "/assets/cards.glb";
const LANYARD_TEXTURE_PATH = "/assets/new.jpeg";
const PHOTO_TEXTURE_PATH = "/assets/kaushik.jpg";

useGLTF.preload(GLTF_PATH);
useTexture.preload(LANYARD_TEXTURE_PATH);
useTexture.preload(PHOTO_TEXTURE_PATH);

export default function BandCard() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full" style={{ pointerEvents: "none" }}>
      <Suspense fallback={null}>
        <Canvas
          gl={{ alpha: true, antialias: true }}
          dpr={[1, 2]}
          camera={{
            position: isMobile ? [0, 0, 15] : [0, 0, 13],
            fov: isMobile ? 32 : 25,
          }}
          style={{
            background: "transparent",
            width: "100%",
            height: "100%",
            pointerEvents: "auto",
            touchAction: "none",
          }}
        >
          <ambientLight intensity={1.5} />
          <Physics interpolate gravity={[0, -25, 0]} timeStep={1 / 60}>
            <Band isMobile={isMobile} />
          </Physics>
          <Environment blur={0.75}>
            <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
          </Environment>
        </Canvas>
      </Suspense>
    </div>
  );
}

function Band({ isMobile, maxSpeed = 50, minSpeed = 10 }: { isMobile: boolean; maxSpeed?: number; minSpeed?: number }) {
  const band = useRef<any>(null);
  const fixed = useRef<any>(null);
  const j1 = useRef<any>(null);
  const j2 = useRef<any>(null);
  const j3 = useRef<any>(null);
  const card = useRef<any>(null);

  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();

  const segmentProps: any = {
    type: "dynamic",
    canSleep: true,
    colliders: false,
    angularDamping: 4,
    linearDamping: 4,
  };

  const gltf = useGLTF(GLTF_PATH) as any;
  const nodes = gltf?.nodes || {};
  const materials = gltf?.materials || {};
  const lanyardTexture = useTexture(LANYARD_TEXTURE_PATH);
  const photoTexture = useTexture(PHOTO_TEXTURE_PATH);

  photoTexture.flipY = false;
  photoTexture.center.set(0.5, 0.5);
  photoTexture.repeat.set(1.0, 1.0);
  photoTexture.offset.set(0.25, 0.0);

  lanyardTexture.wrapS = THREE.RepeatWrapping;
  lanyardTexture.wrapT = THREE.RepeatWrapping;
  lanyardTexture.wrapT = THREE.RepeatWrapping;

  const { width, height } = useThree((state) => state.size);
  const [curve] = useState(() => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]));
  const [dragged, drag] = useState<any>(null);
  const [hovered, hover] = useState(false);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1] as any);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1] as any);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1] as any);
  
  // Attach joint at y = 1.75 to align exactly with the clamp ring position
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.75, 0.08]] as any);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => { document.body.style.cursor = "auto"; };
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged !== null && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      const newX = vec.x - dragged.x;
      let newY = vec.y - dragged.y;
      const newZ = 0;
      if (isMobile) vec.multiplyScalar(0.92);
      const limit = isMobile ? -0.05 : -0.2;
      if (state.pointer.y < limit) newY = card.current.translation().y;
      card.current.setNextKinematicTranslation({ x: newX, y: newY, z: newZ });
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped) ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        const d = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())));
        ref.current.lerped.lerp(ref.current.translation(), delta * (minSpeed + d * (maxSpeed - minSpeed)));
      });
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      if (band.current?.geometry) band.current.geometry.setPoints(curve.getPoints(32));
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
    }
  });

  curve.curveType = "chordal";

  return (
    <>
      {/* Centered Hanger Group */}
      <group position={isMobile ? [0, 2.2, 0] : [0, 3.2, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0, -0.5, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0, -1.0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0, -1.5, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[0, -2.0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[1.2, 1.6, 0.01]} />
          
          {/* Card visual group - restored original y-position of -1.2 to connect visual meshes correctly */}
          <group
            scale={isMobile ? 2.5 : 3.5}
            position={[0, -1.2, 0.08]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e: any) => {
              e.stopPropagation();
              e.target.releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e: any) => {
              e.target.setPointerCapture(e.pointerId);
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())));
            }}
          >
            {nodes?.card?.geometry && (
              <mesh geometry={nodes.card.geometry}>
                <meshPhysicalMaterial
                  {...materials.base}
                  map={photoTexture}
                  roughness={0.05}
                  metalness={0.4}
                  reflectivity={0.8}
                  clearcoat={1}
                  clearcoatRoughness={0.05}
                  emissive="white"
                  emissiveIntensity={0.05}
                />

                {/* Stylish Name Plate Overlay - offset to the bottom of the card */}
                <group position={[0, -0.8, 0.02]}>
                  <mesh position={[0, -0.05, -0.005]}>
                    <planeGeometry args={[0.8, 0.28]} />
                    <meshBasicMaterial color="#16181D" transparent opacity={0.6} depthWrite={false} />
                  </mesh>
                  <Text
                    fontSize={0.08}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    fontWeight="bold"
                    letterSpacing={0.05}
                  >
                    KAUSHIK K
                  </Text>
                  <Text
                    position={[0, -0.12, 0]}
                    fontSize={0.04}
                    color="rgba(255,255,255,0.85)"
                    anchorX="center"
                    anchorY="middle"
                    fontStyle="italic"
                  >
                    Software Developer
                  </Text>
                </group>
              </mesh>
            )}
            {nodes?.clip?.geometry && <mesh geometry={nodes.clip.geometry} material={materials.metal} />}
            {nodes?.clamp?.geometry && <mesh geometry={nodes.clamp.geometry} material={materials.metal} />}
          </group>
        </RigidBody>
      </group>
      
      <mesh ref={band}>
        {/* @ts-expect-error meshline */}
        <meshLineGeometry />
        {/* @ts-expect-error meshline */}
        <meshLineMaterial
          transparent
          opacity={0.9}
          color="white"
          resolution={[width, height]}
          useMap
          map={lanyardTexture}
          repeat={[-8, 1]}
          lineWidth={1}
        />
      </mesh>
    </>
  );
}
