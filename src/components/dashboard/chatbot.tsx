import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, Send } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import * as THREE from 'three';
// @ts-ignore
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { useToast } from "@/hooks/use-toast";

type Message = {
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
};

const ChatBot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      content: "Hello! I'm your Resume Assistant. Upload your resume and a job description, and I'll help you optimize your application.",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const clock = useRef(new THREE.Clock());
  const sceneRef = useRef<THREE.Scene | null>(null);
  const modelRef = useRef<THREE.Group | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  useEffect(() => {
    let scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer;
    const canvas = canvasRef.current;
    
    if (!canvas) return;
    
    scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = null;

    camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.set(0, 0, 35);

    renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setSize(180, 180);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.6);
    hemiLight.position.set(0, 50, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight.position.set(-8, 12, 8);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const loader = new GLTFLoader();
    const texture = new THREE.TextureLoader().load('/Wolf3D_Avatar.png');
    texture.flipY = false;

    const customMaterial = new THREE.MeshPhongMaterial({
      map: texture,
      color: 0xffffff,
      skinning: true,
    });

    const handleResize = () => {
      if (canvas && renderer) {
        renderer.setSize(180, 180);
        renderer.setPixelRatio(window.devicePixelRatio);
      }
    };

    window.addEventListener('resize', handleResize);

    loader.load('/character.glb', (gltf) => {
      const model = gltf.scene;
      modelRef.current = model;
      
      model.traverse((o: any) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
          o.material = customMaterial;
        }
      });

      model.scale.set(3, 3, 3);
      model.position.y = -11;
      scene.add(model);

      mixerRef.current = new THREE.AnimationMixer(model);
      setModelLoaded(true);
  
      new GLTFLoader().load('/waving.glb', (waveData) => {
        if (mixerRef.current) {
          const waveClip = waveData.animations[0];
          const waveAction = mixerRef.current.clipAction(waveClip);
          waveAction.setLoop(THREE.LoopRepeat);
          waveAction.play();
        }
      }, undefined, (error) => {
        console.error('Error loading waving animation:', error);
        toast({ title: "Error", description: "Failed to load avatar animation.", variant: "destructive" });
      });
    }, undefined, (error) => {
      console.error('Error loading 3D model:', error);
      toast({ title: "Error", description: "Failed to load 3D avatar.", variant: "destructive" });
    });

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (mixerRef.current) {
        mixerRef.current.update(clock.current.getDelta());
      }
      renderer.render(scene, camera);
    };

    animate();

    // Cleanup on unmount
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
        mixerRef.current.uncacheRoot(modelRef.current!);
      }
      if (modelRef.current) {
        scene.remove(modelRef.current);
      }
      renderer.dispose();
      if (sceneRef.current) {
        sceneRef.current.clear();
      }
    };
  }, [toast]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const question = inputMessage.trim();
    if (!question) return;

    if (loading) return;

    const userMessage: Message = {
      content: question,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5001/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: question }),
        mode: "cors"
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      
      if (!data || typeof data.reply !== 'string') {
        throw new Error('Invalid response format');
      }

      const botMessage: Message = {
        content: data.reply,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error during fetch:", error);
      toast({
        title: "Error",
        description: "Failed to get response from assistant. Please try again.",
        variant: "destructive"
      });
      setMessages(prev => [...prev, {
        content: "⚠️ Failed to contact the assistant. Please try again later.",
        sender: 'bot',
        timestamp: new Date(),
      }]);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="relative p-6 bg-white rounded-xl resume-shadow h-full flex flex-col" style={{ minHeight: "500px" }}>
      {/* 3D Character in top-right corner */}
      <canvas
        ref={canvasRef}
        className="absolute top-4 right-4 w-[180px] h-[180px] z-10"
      />
      <div className="flex items-center mb-4">
        <div className="p-2 bg-resume-blue-50 rounded-lg mr-3">
          <MessageSquare className="h-5 w-5 text-resume-blue-600" />
        </div>
        <h2 className="text-2xl font-semibold text-resume-blue-800">Resume Assistant</h2>
      </div>

      <ScrollArea className="flex-grow mb-4" style={{ height: "600px" }}>
        <div className="space-y-4 pr-4">
          {messages.map((message, index) => (
            <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-lg p-3 ${message.sender === 'user' ? 'bg-resume-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                <p>{message.content}</p>
                <div className={`text-xs mt-1 ${message.sender === 'user' ? 'text-resume-blue-100' : 'text-gray-500'}`}>
                  {formatTime(message.timestamp)}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      <form onSubmit={handleSendMessage} className="flex items-center">
        <Input
          type="text"
          placeholder="Ask a question about your resume..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          className="flex-grow mr-2"
          disabled={loading}
        />
        <Button type="submit" className="bg-resume-blue-600 hover:bg-resume-blue-700" disabled={loading}>
          {loading ? '...' : <Send className="h-4 w-4" />}
        </Button>
      </form>
    </div>
  );
};

export default ChatBot;
