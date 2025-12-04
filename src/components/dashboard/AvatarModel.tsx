import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const Model = () => {
  const { scene } = useGLTF('/character.glb');
  const modelRef = useRef(null);

  useEffect(() => {
    if (modelRef.current) {
      modelRef.current.traverse((child) => {
        if (child.isMesh) {
          child.material.metalness = 0.1;
          child.material.roughness = 0.3;
          child.material.emissive = new THREE.Color(0xffffff);
          child.material.emissiveIntensity = 0.2;
        }
      });
      modelRef.current.scale.set(0.8, 0.8, 0.8);
    }
  }, []);

  return <primitive object={scene} ref={modelRef} />;
};

useGLTF.preload('/character.glb');

const AvatarModel = () => {
  return (
    <div style={{
      position: 'absolute',
      top: '10px',
      right: '10px',
      width: '150px',
      height: '150px',
      zIndex: 10,
    }}>
      <Canvas shadows camera={{ position: [2, 2, 2], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight intensity={2} position={[3, 5, 5]} castShadow />
        <pointLight intensity={1.5} position={[-2, 2, 2]} />

        <Suspense fallback={null}>
          <Model />
        </Suspense>

        <OrbitControls enableZoom={false} enablePan={false} autoRotate />
      </Canvas>
    </div>
  );
};

export default AvatarModel;
