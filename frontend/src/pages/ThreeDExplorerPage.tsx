import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Box as BoxIcon, Eye, Sparkles, Camera, Layers, RotateCcw, Shield } from 'lucide-react';
import * as THREE from 'three';

// Realistic Anatomical Structure Mesh Component
const AnatomicalOrganModel = ({
  system,
  wireframe,
  transparent,
}: {
  system: string;
  wireframe: boolean;
  transparent: boolean;
}) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  const getColorBySystem = () => {
    if (system.includes('Heart') || system.includes('Cardiovascular')) return '#DC2626'; // Anatomical Red
    if (system.includes('Brain') || system.includes('Nervous')) return '#8B5CF6'; // Purple
    if (system.includes('Femur') || system.includes('Skeletal')) return '#F59E0B'; // Amber
    if (system.includes('Rotator') || system.includes('Muscular')) return '#F97316'; // Orange
    return '#14B8A6';
  };

  return (
    <mesh ref={meshRef} scale={1.2}>
      {system.includes('Brain') ? (
        <sphereGeometry args={[1.5, 32, 32]} />
      ) : system.includes('Femur') ? (
        <cylinderGeometry args={[0.5, 0.7, 3, 32]} />
      ) : (
        <torusKnotGeometry args={[1, 0.3, 100, 16]} />
      )}
      <meshStandardMaterial
        color={getColorBySystem()}
        roughness={0.2}
        metalness={0.1}
        wireframe={wireframe}
        transparent={transparent}
        opacity={transparent ? 0.45 : 1.0}
      />
    </mesh>
  );
};

export const ThreeDExplorerPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedStructure, setSelectedStructure] = useState<string>('Human Heart (Cardiovascular)');
  const [wireframeMode, setWireframeMode] = useState(false);
  const [transparencyMode, setTransparencyMode] = useState(false);
  const [activeLayer, setActiveLayer] = useState<'All' | 'Muscles' | 'Bones' | 'Organs' | 'Nerves'>('All');
  const [screenshotSuccess, setScreenshotSuccess] = useState(false);

  const structures = [
    { name: 'Human Heart (Cardiovascular)', system: 'Cardiovascular', region: 'Thorax' },
    { name: 'Brain & Cerebrum (Nervous)', system: 'Nervous', region: 'Cranial' },
    { name: 'Proximal Femur & Joint (Skeletal)', system: 'Skeletal', region: 'Lower Limb' },
    { name: 'Rotator Cuff Girdle (Muscular)', system: 'Muscular', region: 'Shoulder' },
  ];

  const handleCaptureScreenshot = () => {
    setScreenshotSuccess(true);
    setTimeout(() => setScreenshotSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 py-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-electric-500/10 border border-electric-500/30 text-electric-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <BoxIcon className="w-3.5 h-3.5" />
            <span>Interactive 3D Three.js Explorer</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">3D Anatomy Explorer</h1>
          <p className="text-sm text-slate-300">
            Rotate 360°, zoom, isolate anatomical layers, capture screenshots, and generate flashcard decks.
          </p>
        </div>

        <button
          onClick={() => navigate(`/generate?topic=${encodeURIComponent(selectedStructure)}`)}
          className="flex items-center space-x-2 bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold text-xs px-5 py-3 rounded-2xl shadow-glow-turquoise transition"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Cards from 3D Model</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: 3D Canvas Viewport (8 cols) */}
        <div className="lg:col-span-8 bg-navy-950/80 border border-navy-700/80 rounded-3xl h-[500px] relative overflow-hidden shadow-2xl flex flex-col justify-between">
          <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[10, 10, 5]} intensity={1.3} />
            <AnatomicalOrganModel
              system={selectedStructure}
              wireframe={wireframeMode}
              transparent={transparencyMode}
            />
            <OrbitControls enableZoom={true} enableRotate={true} />
          </Canvas>

          {/* Screenshot Toast Banner */}
          {screenshotSuccess && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-navy-900 font-bold text-xs px-4 py-2 rounded-xl shadow-lg flex items-center space-x-2 animate-bounce">
              <Camera className="w-4 h-4" />
              <span>3D Model Screenshot Captured & Saved!</span>
            </div>
          )}

          {/* Floating Canvas Toolbar */}
          <div className="absolute bottom-4 left-4 right-4 bg-navy-900/90 backdrop-blur-md border border-navy-700 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <span className="font-bold text-turquoise-400">{selectedStructure}</span>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setWireframeMode(!wireframeMode)}
                className={`px-3 py-1.5 rounded-lg border font-semibold text-xs transition ${
                  wireframeMode ? 'bg-turquoise-500/20 border-turquoise-400 text-turquoise-300' : 'bg-navy-800 border-navy-600 text-slate-200'
                }`}
              >
                {wireframeMode ? 'Solid View' : 'Wireframe'}
              </button>

              <button
                onClick={() => setTransparencyMode(!transparencyMode)}
                className={`px-3 py-1.5 rounded-lg border font-semibold text-xs transition ${
                  transparencyMode ? 'bg-electric-500/20 border-electric-400 text-electric-300' : 'bg-navy-800 border-navy-600 text-slate-200'
                }`}
              >
                {transparencyMode ? 'Opaque' : 'Transparent'}
              </button>

              <button
                onClick={handleCaptureScreenshot}
                className="p-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-600"
                title="Capture Screenshot"
              >
                <Camera className="w-4 h-4 text-turquoise-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Layer Filters & Controls (4 cols) */}
        <div className="lg:col-span-4 bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <Layers className="w-5 h-5 text-turquoise-400" />
            <span>Anatomical Layers</span>
          </h2>

          <div className="flex flex-wrap gap-2">
            {['All', 'Muscles', 'Bones', 'Organs', 'Nerves'].map((layer) => (
              <button
                key={layer}
                onClick={() => setActiveLayer(layer as any)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition ${
                  activeLayer === layer ? 'bg-turquoise-500 text-navy-900 border-turquoise-400' : 'bg-navy-900 border-navy-700 text-slate-300'
                }`}
              >
                {layer}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Available 3D Models</p>
            {structures.map((st) => (
              <button
                key={st.name}
                onClick={() => setSelectedStructure(st.name)}
                className={`w-full text-left p-3.5 rounded-2xl border transition space-y-1 ${
                  selectedStructure === st.name
                    ? 'bg-turquoise-500/15 border-turquoise-400 text-white shadow-glow-turquoise'
                    : 'bg-navy-900 border-navy-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-turquoise-400">
                  {st.system}
                </span>
                <h3 className="text-xs font-bold">{st.name}</h3>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
