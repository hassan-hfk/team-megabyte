'use client';

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment, Lightformer, useProgress, Html } from '@react-three/drei';
import * as THREE from 'three';
import { CubeIcon } from '@/components/ui/Icons';

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/10 border-t-white" />
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/60">{Math.round(progress)}%</p>
      </div>
    </Html>
  );
}

function SpinningModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const ref = useRef<THREE.Group>(null);

  // Normalise every model to the same size and centre it, so any robot's
  // GLB frames nicely without hand-tuning the camera.
  const { scale, offset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const s = 4 / Math.max(size.x, size.y, size.z || 1);
    return { scale: s, offset: center.multiplyScalar(-1) };
  }, [scene]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={ref} scale={scale}>
      <primitive object={scene} position={offset} />
    </group>
  );
}

/** Interactive 3D CAD model of a robot (drag to rotate, scroll to zoom). */
export default function ModelViewer({ url = '/models/megabyte-v2.glb' }: { url?: string }) {
  return (
    <div className="relative h-full w-full bg-[radial-gradient(ellipse_at_50%_60%,#1a1a1a,#000_70%)]">
      <Canvas gl={{ antialias: true }} dpr={[1, 2]} camera={{ position: [4.2, 2.6, 5.2], fov: 40 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        {/* Red and green rim lights — the team colours */}
        <directionalLight position={[-5, 3, -5]} intensity={0.5} color="#e5322d" />
        <directionalLight position={[5, 2, -5]} intensity={0.35} color="#23a55a" />
        <Suspense fallback={<Loader />}>
          <SpinningModel url={url} />
          {/* Studio reflections built from light panels — no HDR download from an outside CDN. */}
          <Environment resolution={256}>
            <Lightformer form="rect" intensity={2.5} position={[0, 5, -6]} scale={[10, 4, 1]} />
            <Lightformer form="rect" intensity={1.5} position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
            <Lightformer form="rect" intensity={1.5} position={[6, 1, 0]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
            <Lightformer form="ring" color="#e5322d" intensity={2} position={[-4, 3, 4]} scale={2} />
            <Lightformer form="ring" color="#23a55a" intensity={1.5} position={[4, 3, 4]} scale={2} />
          </Environment>
        </Suspense>
        <OrbitControls makeDefault enableZoom enablePan={false} minDistance={3} maxDistance={14} target={[0, 0, 0]} />
      </Canvas>
      <p className="pointer-events-none absolute bottom-5 left-1/2 m-0 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-white/55">
        <CubeIcon className="h-3.5 w-3.5" />
        Drag to rotate · Scroll to zoom
      </p>
    </div>
  );
}
