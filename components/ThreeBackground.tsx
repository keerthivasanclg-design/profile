// import React, { useRef } from 'react';
// import { Canvas, useFrame } from '@react-three/fiber';
// import { Float, Stars, Sparkles, MeshDistortMaterial } from '@react-three/drei';
// import * as THREE from 'three';

// // Add type definitions for React Three Fiber elements to JSX.IntrinsicElements
// // This fixes the "Property ... does not exist on type 'JSX.IntrinsicElements'" errors.
// declare global {
//   namespace JSX {
//     interface IntrinsicElements {
//       group: any;
//       mesh: any;
//       icosahedronGeometry: any;
//       meshStandardMaterial: any;
//       sphereGeometry: any;
//       torusGeometry: any;
//       dodecahedronGeometry: any;
//       octahedronGeometry: any;
//       boxGeometry: any;
//       color: any;
//       fog: any;
//       ambientLight: any;
//       directionalLight: any;
//     }
//   }
// }

// const AnimatedBackground = () => {
//   const groupRef = useRef<THREE.Group>(null);
//   const sphereRef = useRef<THREE.Mesh>(null);

//   useFrame((state) => {
//     if (groupRef.current) {
//       // Slow constant rotation
//       groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      
//       // Subtle mouse parallax
//       const { x, y } = state.pointer;
//       // Lerp towards mouse position for smooth movement
//       groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, y * 0.1, 0.1);
//       groupRef.current.rotation.y += x * 0.05;
//     }
    
//     if (sphereRef.current) {
//         // Pulse effect for the core
//         const scale = 1.8 + Math.sin(state.clock.getElapsedTime() * 1.5) * 0.1;
//         sphereRef.current.scale.set(scale, scale, scale);
//     }
//   });

//   return (
//     <group ref={groupRef}>
//       {/* Deep Space Stars */}
//       <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
//       {/* Ambient Particles - Data Dust */}
//       <Sparkles count={200} scale={20} size={2} speed={0.4} opacity={0.4} color="#10b981" />
//       <Sparkles count={150} scale={15} size={3} speed={0.2} opacity={0.6} color="#3b82f6" />

//       {/* Central Abstract Structure */}
//       <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
//         {/* Wireframe Outer Shell */}
//         <mesh>
//           <icosahedronGeometry args={[4, 1]} />
//           <meshStandardMaterial color="#334155" wireframe transparent opacity={0.1} />
//         </mesh>
        
//         {/* Glowing Liquid Core */}
//         <mesh ref={sphereRef}>
//            <sphereGeometry args={[1, 64, 64]} />
//            <MeshDistortMaterial 
//              color="#0f172a"
//              emissive="#10b981"
//              emissiveIntensity={0.3}
//              roughness={0.1}
//              metalness={1}
//              distort={0.5}
//              speed={1.5}
//            />
//         </mesh>

//         {/* Orbiting Rings */}
//         <mesh rotation={[Math.PI / 3, 0, 0]}>
//             <torusGeometry args={[5.5, 0.02, 16, 100]} />
//             <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1.5} />
//         </mesh>
        
//         <mesh rotation={[-Math.PI / 3, 0, 0]}>
//             <torusGeometry args={[6, 0.02, 16, 100]} />
//             <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.5} />
//         </mesh>
//       </Float>

//       {/* Floating Tech Primitives - Representing Stack Components */}
//       <Float speed={2} rotationIntensity={2} floatIntensity={2}>
//           <mesh position={[-6, 4, -2]}>
//             <dodecahedronGeometry args={[0.8, 0]} />
//             <meshStandardMaterial color="#3b82f6" roughness={0.2} metalness={0.8} />
//           </mesh>
//       </Float>

//       <Float speed={1.8} rotationIntensity={1.5} floatIntensity={1.5}>
//           <mesh position={[6, -3, -3]}>
//             <octahedronGeometry args={[1, 0]} />
//             <meshStandardMaterial color="#10b981" roughness={0.2} metalness={0.8} />
//           </mesh>
//       </Float>
      
//       <Float speed={2.2} rotationIntensity={1} floatIntensity={1}>
//           <mesh position={[-4, -5, 2]}>
//             <boxGeometry args={[0.8, 0.8, 0.8]} />
//             <meshStandardMaterial color="#f59e0b" roughness={0.2} metalness={0.8} />
//           </mesh>
//       </Float>
//     </group>
//   );
// };

// export const ThreeBackground: React.FC = () => {
//   return (
//     <div className="fixed inset-0 -z-10 bg-slate-950">
//       <Canvas camera={{ position: [0, 0, 12], fov: 40 }} gl={{ antialias: true }}>
//          <color attach="background" args={['#020617']} />
//          {/* Fog creates depth by fading distant objects */}
//          <fog attach="fog" args={['#020617', 10, 35]} />
         
//          <ambientLight intensity={0.5} />
//          {/* Dual-colored rim lighting for dramatic effect */}
//          <directionalLight position={[5, 5, 5]} intensity={2} color="#3b82f6" />
//          <directionalLight position={[-5, -5, -5]} intensity={2} color="#10b981" />
         
//          <AnimatedBackground />
//       </Canvas>
//       {/* Overlay to ensure text readability */}
//       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/40 to-slate-950/80 pointer-events-none" />
//     </div>
//   );
// };

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Sparkles, MeshDistortMaterial, Trail } from '@react-three/drei';
import * as THREE from 'three';

// Add type definitions for React Three Fiber elements to JSX.IntrinsicElements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      icosahedronGeometry: any;
      meshStandardMaterial: any;
      sphereGeometry: any;
      torusGeometry: any;
      dodecahedronGeometry: any;
      octahedronGeometry: any;
      boxGeometry: any;
      color: any;
      fog: any;
      ambientLight: any;
      directionalLight: any;
    }
  }
}

const ReactAtom = () => {
  const groupRef = useRef<THREE.Group>(null);
  const nucleusRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Rotate the whole atom slowly
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      groupRef.current.rotation.z = state.clock.getElapsedTime() * 0.05;
    }
    if (nucleusRef.current) {
       // Pulse the nucleus
       const scale = 1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.15;
       nucleusRef.current.scale.set(scale, scale, scale);
    }
  });

  const ringColor = "#61dafb"; // React Blue
  const ringEmissive = "#22d3ee";
  
  // Common props for the electron rings
  const ringGeometryArgs: [number, number, number, number] = [3.5, 0.05, 16, 100]; // Radius, Tube, RadialSeg, TubSeg
  
  return (
    <group ref={groupRef} scale={0.8}>
      {/* NUCLEUS (The Core) */}
      <mesh ref={nucleusRef}>
        <sphereGeometry args={[0.8, 64, 64]} />
        <MeshDistortMaterial 
             color={ringColor}
             emissive={ringEmissive}
             emissiveIntensity={0.8}
             roughness={0.1}
             metalness={0.8}
             distort={0.4}
             speed={3}
        />
      </mesh>

      {/* ELECTRON RINGS */}
      {/* Ring 1 */}
      <group rotation={[0, 0, Math.PI / 3]}>
        <mesh scale={[1, 2.6, 1]}> 
          <torusGeometry args={ringGeometryArgs} />
          <meshStandardMaterial color={ringColor} emissive={ringEmissive} emissiveIntensity={0.5} roughness={0} metalness={1} />
        </mesh>
      </group>

      {/* Ring 2 */}
      <group rotation={[0, 0, -Math.PI / 3]}>
        <mesh scale={[1, 2.6, 1]}> 
           <torusGeometry args={ringGeometryArgs} />
           <meshStandardMaterial color={ringColor} emissive={ringEmissive} emissiveIntensity={0.5} roughness={0} metalness={1} />
        </mesh>
      </group>

      {/* Ring 3 */}
      <group rotation={[0, 0, 0]}>
        <mesh scale={[2.6, 1, 1]}> 
           <torusGeometry args={ringGeometryArgs} />
           <meshStandardMaterial color={ringColor} emissive={ringEmissive} emissiveIntensity={0.5} roughness={0} metalness={1} />
        </mesh>
      </group>
      
      {/* Central Glow */}
      <pointLight distance={10} intensity={4} color={ringColor} />
    </group>
  );
};

const AnimatedBackground = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle mouse parallax for the whole container
      const { x, y } = state.pointer;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, y * 0.05, 0.1);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x * 0.05, 0.1);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Deep Space Stars */}
      <Stars radius={300} depth={50} count={7000} factor={4} saturation={0} fade speed={1} />
      
      {/* React Blue & MERN Green Particles */}
      <Sparkles count={100} scale={25} size={3} speed={0.4} opacity={0.6} color="#61dafb" />
      <Sparkles count={100} scale={25} size={2} speed={0.3} opacity={0.4} color="#10b981" />

      {/* The Main React Component */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
         <ReactAtom />
      </Float>

      {/* Floating Tech Primitives - Representing other stack elements */}
      {/* MongoDB Green Leaf/Shape */}
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1.5}>
          <mesh position={[6, -3, -3]}>
            <octahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial color="#10b981" wireframe emissive="#10b981" emissiveIntensity={0.5} />
          </mesh>
      </Float>
      
      {/* JS Yellow Cube */}
      <Float speed={2.2} rotationIntensity={1} floatIntensity={1}>
          <mesh position={[-5, -4, 1]}>
            <boxGeometry args={[0.6, 0.6, 0.6]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.2} metalness={0.8} />
          </mesh>
      </Float>
      
      {/* Node/Backend Shape */}
      <Float speed={1.8} rotationIntensity={2} floatIntensity={2}>
          <mesh position={[-6, 4, -2]}>
            <dodecahedronGeometry args={[0.7, 0]} />
            <meshStandardMaterial color="#6366f1" roughness={0.2} metalness={0.8} />
          </mesh>
      </Float>
    </group>
  );
};

export const ThreeBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-slate-950">
      <Canvas camera={{ position: [0, 0, 14], fov: 45 }} gl={{ antialias: true }}>
         <color attach="background" args={['#020617']} />
         {/* Dark Fog for depth */}
         <fog attach="fog" args={['#020617', 10, 40]} />
         
         <ambientLight intensity={0.4} />
         
         {/* Dramatic Lighting for the Atom */}
         <directionalLight position={[5, 5, 5]} intensity={1.5} color="#61dafb" />
         <directionalLight position={[-5, -5, -5]} intensity={1} color="#a855f7" />
         <pointLight position={[0, 0, 0]} intensity={1} color="#ffffff" />
         
         <AnimatedBackground />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/40 to-slate-950/80 pointer-events-none" />
    </div>
  );
};