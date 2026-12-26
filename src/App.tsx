/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useMemo } from 'react';
import Matter from 'matter-js';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Github, Twitter, Instagram, PawPrint, ChevronDown, ChevronLeft, ChevronRight, Dog, Mail, ShoppingBag } from 'lucide-react';

import type { InquiryKind } from './inquiry';
import { InquiryDialog } from './InquiryDialog';
import { ETSY_SHOP_URL, PAGE_PATHS, PAGE_SEO, SITE_URL, getPageFromPath } from './routes';

const AnimalFace = ({ type, color = "currentColor", size = 40, className = "" }: { type: 'CAT' | 'DOG' | 'SMILE', color?: string, size?: number, className?: string }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" className={className} style={{ overflow: 'visible' }}>
      <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {type === 'SMILE' && (
          <>
            <circle cx="18" cy="22" r="2.5" fill={color} stroke="none" />
            <circle cx="42" cy="22" r="2.5" fill={color} stroke="none" />
            <path d="M15 35c0 8.284 6.716 15 15 15s15-6.716 15-15" />
          </>
        )}
        {type === 'CAT' && (
          <>
            <circle cx="20" cy="25" r="2" fill={color} stroke="none" />
            <circle cx="40" cy="25" r="2" fill={color} stroke="none" />
            <path d="M27 32h6l-3 3z" fill={color} stroke="none" />
            <path d="M27 35c0 3 3 3 3 3s3 0 3-3" />
            <path d="M15 32l-10-2M15 35l-10 0M45 32l10-2M45 35l10 0" strokeWidth="1" />
          </>
        )}
        {type === 'DOG' && (
          <>
            <circle cx="18" cy="22" r="3" fill={color} stroke="none" />
            <circle cx="42" cy="22" r="3" fill={color} stroke="none" />
            <ellipse cx="30" cy="32" rx="6" ry="4" fill={color} stroke="none" />
            <path d="M27 38c0 3 3 3 3 3s3 0 3-3" />
          </>
        )}
      </g>
    </svg>
  );
};

const PixelDog = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 16 16" 
    fill="currentColor" 
    className={className}
    style={{ imageRendering: 'pixelated' }}
  >
    <path d="M3 2h2v2H3V2zm8 0h2v2h-2V2zM2 4h12v2H2V4zM2 6h2v6H2V6zm10 0h2v6h-2V6zM4 12h8v2H4v-2zM5 7h2v2H5V7zm4 0h2v2H9V7zM7 9h2v2H7V9z" />
  </svg>
);

const FloatingCompanion = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [type, setType] = useState<'CAT' | 'DOG'>('CAT');

  useEffect(() => {
    const trigger = () => {
      if (Math.random() > 0.7) {
        setType(Math.random() > 0.5 ? 'CAT' : 'DOG');
        setIsVisible(true);
        setTimeout(() => setIsVisible(false), 5000);
      }
    };
    const interval = setInterval(trigger, 20000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, x: 0 }}
          animate={{ y: 0, x: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
          className="fixed bottom-0 right-10 z-[60] pointer-events-none select-none"
        >
          <div className="relative group">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest shadow-sm border border-ink/5 opacity-0 group-hover:opacity-100 transition-opacity">
              {type === 'CAT' ? 'Meow?' : 'Woof!'}
            </div>
            <AnimalFace type={type} size={80} color="#141414" className="opacity-80" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};


const PageTitle = ({ text, className = "" }: { text: string, className?: string }) => {
  return (
    <h2 className={`text-3xl md:text-[4vw] font-bold uppercase tracking-tighter leading-[0.9] text-ink mb-10 md:mb-12 flex flex-col items-start ${className}`}>
      <span className="whitespace-nowrap">
        {text.split("").map((c, i) => <InteractiveLetter key={`${text}-${i}`} char={c} />)}
      </span>
    </h2>
  );
};

const InteractiveLetter = ({ char }: { char: string, key?: string }) => {
  return (
    <motion.span
      whileHover={{ 
        scale: 1.4,
        rotate: [0, -15, 15, -10, 0],
        y: -8,
        color: '#DB562E',
        transition: { duration: 0.4, ease: "backOut" }
      }}
      className="inline-block cursor-pointer relative"
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
};

const Sidebar = ({ activePage, setActivePage, isOpen, setIsOpen, setActiveOverlay, onContact }: { activePage: string, setActivePage: (page: string) => void, isOpen?: boolean, setIsOpen?: (open: boolean) => void, setActiveOverlay: (overlay: string | null) => void, onContact: () => void }) => {
  const menuItems = [
    { name: 'HOME', color: '#DB562E' },
    { name: 'PORTRAITS', color: '#8DB7D2' },
    { name: 'WINDOW ART', color: '#3C6CA2' },
    { name: 'COMMISSION', color: '#DB562E' },
    { name: 'FOR BUSINESS', color: '#8DB7D2' },
    { name: 'ABOUT', color: '#3C6CA2' }
  ];
  const footerItems = ['Location', 'FAQ', 'Credits'];
  
  const sidebarRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      ref={sidebarRef}
      className={`h-full flex flex-col p-6 md:pt-[138px] md:pb-6 md:pl-[104px] md:pr-8 bg-bg md:bg-transparent relative overflow-y-auto md:overflow-x-hidden transition-transform duration-300 md:translate-x-0 pointer-events-auto custom-scrollbar ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
    >
      <div className="relative z-10 pointer-events-auto">
        <div className="md:hidden flex justify-end mb-8">
          <button onClick={() => setIsOpen?.(false)} className="p-4 -mr-4">
            <X size={28} />
          </button>
        </div>
        <nav className="flex flex-col gap-3">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.name}
              onClick={() => {
                setActivePage(item.name);
                setIsOpen?.(false);
              }}
              className={`flex items-center text-[11px] md:text-[13px] font-medium uppercase tracking-[0.2em] transition-all cursor-pointer group relative py-1 ${activePage === item.name ? 'text-ink' : 'text-ink/40'}`}
              whileHover={{ y: -1 }}
              transition={{ type: "tween", duration: 0.2 }}
            >
              <span className="relative z-10 transition-colors duration-300" style={{ color: activePage === item.name ? item.color : undefined }}>
                {item.name}
              </span>
              {activePage === item.name && (
                <motion.div 
                  layoutId="sidebar-active"
                  className="absolute left-0 -bottom-0.5 h-[1.5px] w-full origin-left"
                  style={{ backgroundColor: item.color }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                />
              )}
            </motion.button>
          ))}
        </nav>
      </div>
      <div className="mt-10 md:mt-12 pb-6 md:pb-8 relative z-10 pointer-events-auto">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            {footerItems.map((item, index) => {
              const footerColors: Record<string, string> = {
                'Location': '#DB562E',
                'FAQ': '#8DB7D2',
                'Credits': '#3C6CA2'
              };
              const themeColor = footerColors[item] || '#000';
              
              return (
                <motion.button 
                  key={item} 
                  onClick={() => {
                    setActiveOverlay(item);
                    setIsOpen?.(false);
                  }}
                  className="block text-[8px] md:text-[9px] uppercase tracking-[0.1em] font-medium transition-all relative text-left group py-1 text-ink/30 hover:text-ink"
                  whileHover={{ x: 4 }}
                  transition={{ type: "tween", duration: 0.2 }}
                >
                  <span className="relative z-10 group-hover:text-ink transition-colors">{item}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Highlighted Social Links */}
          <div className="flex gap-3 items-center mt-2">
            <motion.button
              type="button"
              onClick={() => { setIsOpen?.(false); onContact(); }}
              aria-label="Contact Yuqi"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="w-7 h-7 flex items-center justify-center bg-[#DB562E] text-white fuzzy shadow-lg"
              style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
            >
              <Mail size={12} strokeWidth={2} />
            </motion.button>
            <motion.a 
              href="https://www.instagram.com/spaceyuqio/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="w-7 h-7 flex items-center justify-center bg-[#8DB7D2] text-white fuzzy shadow-lg"
              style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 40%' }}
            >
              <Instagram size={12} strokeWidth={2} />
            </motion.a>
            <motion.a
              href={ETSY_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shop Yuqi's Art on Etsy"
              title="Shop on Etsy"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="w-7 h-7 flex items-center justify-center bg-[#3C6CA2] text-white fuzzy shadow-lg"
              style={{ borderRadius: '50% 50% 40% 60% / 60% 40% 60% 40%' }}
            >
              <ShoppingBag size={12} strokeWidth={2} />
            </motion.a>
          </div>
        </div>
      </div>
    </div>
  );
};

const ShapesCanvas = ({ setActivePage }: { setActivePage: (page: string) => void }) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const renderRef = useRef<Matter.Render | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);

  useEffect(() => {
    if (!sceneRef.current) return;

    const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint, Events, Vector } = Matter;

    const engine = Engine.create();
    engineRef.current = engine;
    engine.gravity.y = 0; // Zero gravity for floating effect

    const width = sceneRef.current.clientWidth;
    const height = sceneRef.current.clientHeight;
    const isMobile = width < 768;

    const render = Render.create({
      element: sceneRef.current,
      engine: engine,
      options: {
        width,
        height,
        wireframes: false,
        background: 'transparent',
        pixelRatio: window.devicePixelRatio,
      },
    });
    renderRef.current = render;

    // Boundaries
    const wallThickness = 500;
    const wallOptions = { isStatic: true, render: { visible: false } };
    const ground = Bodies.rectangle(width / 2, height + wallThickness / 2, width, wallThickness, wallOptions);
    const ceiling = Bodies.rectangle(width / 2, -wallThickness / 2, width, wallThickness, wallOptions);
    const leftWall = Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height, wallOptions);
    const rightWall = Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height, wallOptions);

    // Create shapes
    const shapes: Matter.Body[] = [];
    const commonColors = ['#8DB7D2', '#FFFFFF']; // Light Blue and White
    const darkBlue = '#3C6CA2';
    const red = '#DB562E';
    const textAreaX = isMobile ? width * 0.9 : width * 0.65;
    const textAreaY = isMobile ? height * 0.4 : height * 0.6;
    
    const shapeCount = isMobile ? 15 : 40;
    for (let i = 0; i < shapeCount; i++) {
      let color;
      // Ensure exactly 1 or 2 of dark blue and red
      if (i === 0) color = darkBlue;
      else if (i === 1) color = red;
      else if (i === 2 && Math.random() > 0.5) color = darkBlue;
      else if (i === 3 && Math.random() > 0.5) color = red;
      else color = commonColors[Math.floor(Math.random() * commonColors.length)];

      let x = Math.random() * width;
      let y = Math.random() * height;
      
      // If dark blue, avoid the text area initially
      if (color === darkBlue) {
        if (x < textAreaX && y < textAreaY) {
          if (Math.random() > 0.5) {
            x = textAreaX + Math.random() * (width - textAreaX);
          } else {
            y = textAreaY + Math.random() * (height - textAreaY);
          }
        }
      }

      const baseSize = isMobile ? 30 : 60;
      const sizeVariation = isMobile ? 40 : 120;
      const size = baseSize + Math.random() * sizeVariation;
      
      let body;
      const type = Math.floor(Math.random() * 5);
      
      if (type === 0) {
        // Organic Blob-like rectangle
        body = Bodies.rectangle(x, y, size, size * 0.7, {
          chamfer: { radius: [size * 0.3, size * 0.1, size * 0.4, size * 0.2] },
          render: { fillStyle: color }
        });
      } else if (type === 1) {
        // Soft Circle
        body = Bodies.circle(x, y, size / 2, {
          render: { fillStyle: color }
        });
      } else if (type === 2) {
        // "Ear" or "Tail" like triangle
        body = Bodies.polygon(x, y, 3, size / 2, {
          chamfer: { radius: 15 },
          render: { fillStyle: color }
        });
      } else if (type === 3) {
        // "Paw" like pill
        body = Bodies.rectangle(x, y, size * 1.2, size * 0.5, {
          chamfer: { radius: size * 0.25 },
          render: { fillStyle: color }
        });
      } else {
        // More irregular organic shape
        body = Bodies.polygon(x, y, 5, size / 2, {
          chamfer: { radius: 20 },
          render: { fillStyle: color }
        });
      }
      
      // Add random rotation
      Matter.Body.rotate(body, Math.random() * Math.PI);
      shapes.push(body);
    }

    Composite.add(engine.world, [ground, ceiling, leftWall, rightWall, ...shapes]);

    // Pick 8 random shapes to have faces
    const faceTypes = ['SMILE', 'CAT', 'DOG'];
    const availableIndices = Array.from({ length: shapes.length }, (_, i) => i);
    for (let i = 0; i < 8; i++) {
      if (availableIndices.length === 0) break;
      const randomIndex = Math.floor(Math.random() * availableIndices.length);
      const shapeIndex = availableIndices.splice(randomIndex, 1)[0];
      const body = shapes[shapeIndex] as any;
      body.hasFace = true;
      body.faceType = faceTypes[Math.floor(Math.random() * faceTypes.length)];
    }

    // Mouse control
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });

    Composite.add(engine.world, mouseConstraint);
    render.mouse = mouse;

    // Draw faces on selected shapes
    Events.on(render, 'afterRender', () => {
      const context = render.context;
      shapes.forEach(body => {
        if ((body as any).hasFace) {
          const { x, y } = body.position;
          const angle = body.angle;
          const type = (body as any).faceType;
          
          context.save();
          context.translate(x, y);
          context.rotate(angle);
          
          context.fillStyle = '#15191A';
          context.strokeStyle = '#15191A';
          context.lineWidth = 2;
          context.lineCap = 'round';

          if (type === 'SMILE') {
            // Draw eyes
            context.beginPath();
            context.arc(-12, -8, 2.5, 0, Math.PI * 2);
            context.arc(12, -8, 2.5, 0, Math.PI * 2);
            context.fill();
            
            // Draw mouth
            context.beginPath();
            context.arc(0, 5, 8, 0.1 * Math.PI, 0.9 * Math.PI);
            context.stroke();
          } else if (type === 'CAT') {
            // Eyes
            context.beginPath();
            context.arc(-10, -5, 2, 0, Math.PI * 2);
            context.arc(10, -5, 2, 0, Math.PI * 2);
            context.fill();

            // Nose
            context.beginPath();
            context.moveTo(-3, 2);
            context.lineTo(3, 2);
            context.lineTo(0, 5);
            context.closePath();
            context.fill();

            // Mouth (w shape)
            context.beginPath();
            context.arc(-3, 5, 3, 0, Math.PI);
            context.stroke();
            context.beginPath();
            context.arc(3, 5, 3, 0, Math.PI);
            context.stroke();

            // Whiskers
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(-15, 2); context.lineTo(-25, 0);
            context.moveTo(-15, 5); context.lineTo(-25, 5);
            context.moveTo(15, 2); context.lineTo(25, 0);
            context.moveTo(15, 5); context.lineTo(25, 5);
            context.stroke();
          } else if (type === 'DOG') {
            // Eyes
            context.beginPath();
            context.arc(-12, -8, 3, 0, Math.PI * 2);
            context.arc(12, -8, 3, 0, Math.PI * 2);
            context.fill();

            // Big Nose
            context.beginPath();
            context.ellipse(0, 2, 6, 4, 0, 0, Math.PI * 2);
            context.fill();

            // Mouth
            context.beginPath();
            context.moveTo(0, 6);
            context.lineTo(0, 10);
            context.stroke();
            context.beginPath();
            context.arc(0, 10, 5, 0.1 * Math.PI, 0.9 * Math.PI);
            context.stroke();

            // Optional: Tongue
            context.fillStyle = '#DB562E';
            context.beginPath();
            context.ellipse(3, 12, 3, 5, 0.2, 0, Math.PI * 2);
            context.fill();
          }
          
          context.restore();
        }
      });
    });

    // Hover effect: Apply force when mouse is near
    Events.on(engine, 'beforeUpdate', () => {
      const mousePos = mouse.position;
      const radius = 300;

      shapes.forEach(body => {
        const dist = Vector.magnitude(Vector.sub(body.position, mousePos));
        if (dist < radius) {
          // Calculate force based on distance (stronger when closer)
          const strength = (1 - dist / radius) * 0.12;
          const force = Vector.mult(Vector.normalise(Vector.sub(body.position, mousePos)), strength);
          Matter.Body.applyForce(body, body.position, force);
        }

        // Dark blue shapes avoid the text area
        if (body.render.fillStyle === darkBlue) {
          if (body.position.x < textAreaX && body.position.y < textAreaY) {
            // Calculate distance to the "safe" edge
            const dx = textAreaX - body.position.x;
            const dy = textAreaY - body.position.y;
            
            // Apply a stronger force towards the bottom-right
            const repulsionStrength = 0.003;
            Matter.Body.applyForce(body, body.position, { 
              x: repulsionStrength * (dx / textAreaX), 
              y: repulsionStrength * (dy / textAreaY) 
            });
          }
        }
        
        // Balanced damping for reactive but controlled movement
        const maxVelocity = 15;
        const currentVelocity = Vector.magnitude(body.velocity);
        if (currentVelocity > maxVelocity) {
          const scaledVelocity = Vector.mult(Vector.normalise(body.velocity), maxVelocity);
          Matter.Body.setVelocity(body, scaledVelocity);
        }

        Matter.Body.setVelocity(body, {
          x: body.velocity.x * 0.96,
          y: body.velocity.y * 0.96
        });
        Matter.Body.setAngularVelocity(body, body.angularVelocity * 0.96);

        // Emergency containment: if they somehow tunnel through walls, bring them back
        if (body.position.x < 0) Matter.Body.setPosition(body, { x: 50, y: body.position.y });
        if (body.position.x > width) Matter.Body.setPosition(body, { x: width - 50, y: body.position.y });
        if (body.position.y < 0) Matter.Body.setPosition(body, { x: body.position.x, y: 50 });
        if (body.position.y > height) Matter.Body.setPosition(body, { x: body.position.x, y: height - 50 });
      });
    });

    const runner = Runner.create();
    Runner.run(runner, engine);
    Render.run(render);
    runnerRef.current = runner;

    // Resize handler
    const handleResize = () => {
      if (!sceneRef.current) return;
      const newWidth = sceneRef.current.clientWidth;
      const newHeight = sceneRef.current.clientHeight;
      
      render.canvas.width = newWidth;
      render.canvas.height = newHeight;
      render.options.width = newWidth;
      render.options.height = newHeight;
      
      // Update walls
      Matter.Body.setPosition(ground, { x: newWidth / 2, y: newHeight + wallThickness / 2 });
      Matter.Body.setPosition(ceiling, { x: newWidth / 2, y: -wallThickness / 2 });
      Matter.Body.setPosition(leftWall, { x: -wallThickness / 2, y: newHeight / 2 });
      Matter.Body.setPosition(rightWall, { x: newWidth + wallThickness / 2, y: newHeight / 2 });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      Render.stop(render);
      Runner.stop(runner);
      Engine.clear(engine);
      render.canvas.remove();
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden fuzzy">
      <div ref={sceneRef} className="absolute inset-0 opacity-100" />
      
      {/* Overlay Text to match the reference style */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-start select-none z-10 overflow-y-auto custom-scrollbar">
        <div className="w-full pt-20 md:pt-[138px] px-6 md:pl-[104px] md:pr-16 pb-20">
          <h1 className="text-[10vw] md:text-[8vw] landscape:text-[12vh] font-bold leading-[0.95] tracking-tighter uppercase text-ink opacity-90 pointer-events-auto flex flex-col items-start mb-8 md:mb-12">
            <span className="flex flex-wrap">{"Hand-drawn".split("").map((c, i) => <InteractiveLetter key={`c-${i}`} char={c} />)}</span>
            <span className="flex flex-wrap">{"pet portraits &".split("").map((c, i) => <InteractiveLetter key={`y-${i}`} char={c} />)}</span>
            <span className="flex flex-wrap">{"3D window art.".split("").map((c, i) => <InteractiveLetter key={`f-${i}`} char={c} />)}</span>
          </h1>
          <div className="max-w-xl">
            <p className="text-sm md:text-base leading-relaxed text-ink/60">
              From my Seattle studio, I create hand-drawn digital pet portraits and made-to-order 3D-printed window art. Portraits come as high-resolution files; physical prints are quoted separately.
            </p>
          </div>
          
          <div className="mt-16 md:mt-12 landscape:mt-4 pointer-events-auto">
            <motion.button
              onClick={() => setActivePage('PORTRAITS')}
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              className="px-8 md:px-10 py-4 md:py-5 border-[2.5px] border-ink bg-white/20 text-ink text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] transition-all relative overflow-hidden group rounded-[2px] jitter-hover"
            >
              <motion.div 
                className="absolute inset-0 bg-ink"
                variants={{
                  hover: { y: 0 }
                }}
                initial={{ y: "100%" }}
                transition={{ type: "tween", ease: "easeInOut", duration: 0.4 }}
              />
              <span className="relative z-10 group-hover:text-bg transition-colors flex items-center gap-4">
                BEGIN YOUR STORY
                <motion.div
                  variants={{
                    hover: { x: 8 }
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <ArrowRight size={16} />
                </motion.div>
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

const BeforeAfterSlider = ({ photoSrc, artSrc }: { photoSrc: string, artSrc: string }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setSliderPos(Math.max(0, Math.min(100, position)));
    });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
      className="relative w-full h-full bg-ink/5 overflow-hidden group/slider select-none"
    >
      {/* Original Photo (Left) */}
      <div className="absolute inset-0">
        <img
          src={photoSrc}
          alt="Original"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Illustration (Right) - Revealed by slider */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPos}%`, borderRight: '1px solid white', willChange: 'width' }}
      >
        <img
          src={artSrc}
          alt="Illustration"
          className="w-full h-full object-cover"
          loading="lazy"
          style={{ width: `${100 / (sliderPos / 100)}%` }}
        />
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-[1px] bg-white z-20 pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-white backdrop-blur-md flex items-center justify-center">
          <div className="flex gap-1">
            <div className="w-0.5 h-2 bg-white" />
            <div className="w-0.5 h-2 bg-white" />
          </div>
        </div>
      </div>


    </div>
  );
};

// ─── Real portrait gallery data ───────────────────────────────────────────────
const COMPARE = [
  { photoSrc: '/images/clean/compare-01-a.png', artSrc: '/images/clean/compare-01-b.png' },
  { photoSrc: '/images/clean/compare-02-a.png', artSrc: '/images/clean/compare-02-b.png' },
  { photoSrc: '/images/clean/compare-03-a.png', artSrc: '/images/clean/compare-03-b.png' },
  { photoSrc: '/images/clean/compare-04-a.png', artSrc: '/images/clean/compare-04-b.png' },
  { photoSrc: '/images/clean/compare-05-a.png', artSrc: '/images/clean/compare-05-b.png' },
  { photoSrc: '/images/clean/compare-06-a.png', artSrc: '/images/clean/compare-06-b.jpg' },
  { photoSrc: '/images/clean/compare-07-a.jpg', artSrc: '/images/clean/compare-07-b.jpg' },
  { photoSrc: '/images/clean/compare-08-a.png', artSrc: '/images/clean/compare-08-b.png' },
];
const PEOPLE_EXTS = ['avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','avif','jpg','png','png','png','png','jpg','jpg','jpg','jpg','png','jpg','png','jpg','png'];

// Video category overrides (video index → category)
const VIDEO_CATS: Record<number, string> = {
  1: 'PEOPLE', 2: 'PEOPLE', 7: 'PEOPLE',
  4: 'OTHERS', 6: 'OTHERS', 9: 'OTHERS', 10: 'OTHERS',
};

function buildPortraitGallery() {
  const items: any[] = [];
  // ANIMALS (skip animal-063 → goes to OTHERS)
  for (let i = 1; i <= 87; i++) {
    if (i === 63) continue;
    items.push({ type: 'image', category: 'ANIMALS', isComparison: false, src: `/images/clean/animal-${String(i).padStart(3,'0')}.avif` });
  }
  // PEOPLE
  for (let i = 1; i <= 38; i++) {
    items.push({ type: 'image', category: 'PEOPLE', isComparison: false, src: `/images/clean/people-${String(i).padStart(3,'0')}.${PEOPLE_EXTS[i-1]}` });
  }
  // OTHERS (including animal-063)
  items.push({ type: 'image', category: 'OTHERS', isComparison: false, src: `/images/clean/animal-063.avif` });
  for (let i = 1; i <= 53; i++) {
    items.push({ type: 'image', category: 'OTHERS', isComparison: false, src: `/images/clean/other-${String(i).padStart(3,'0')}.avif` });
  }
  // BEFORE & AFTER — always large
  for (let i = 0; i < COMPARE.length; i++) {
    items.push({ type: 'image', category: 'BEFORE & AFTER', isComparison: true, isLarge: true, ...COMPARE[i] });
  }
  // Splice videos into ANIMALS section with per-video category assignments
  let vidIdx = 1;
  for (let i = 7; i < 86 + vidIdx && vidIdx <= 22; i += 9) {
    const cat = VIDEO_CATS[vidIdx] || 'ANIMALS';
    items.splice(i, 0, { type: 'video', category: cat, isComparison: false, src: `/images/clean/v-${String(vidIdx).padStart(2,'0')}.mp4` });
    vidIdx++;
  }
  return items.map((item, i) => ({
    id: i + 1,
    title: item.isComparison ? `Before & After #${String(i+1).padStart(3,'0')}` : item.type === 'video' ? `Studio Reel #${String(i+1).padStart(3,'0')}` : item.category === 'PEOPLE' ? `Portrait #${String(i+1).padStart(3,'0')}` : item.category === 'OTHERS' ? `Study #${String(i+1).padStart(3,'0')}` : `Soul Study #${String(i+1).padStart(3,'0')}`,
    color: item.category === 'PEOPLE' ? '#8DB7D2' : item.category === 'BEFORE & AFTER' ? '#3C6CA2' : item.category === 'OTHERS' ? '#A5A198' : '#DB562E',
    isLarge: item.isLarge || (!item.isComparison && item.type !== 'video' && i % 12 === 0),
    ...item,
  }));
}
const ALL_PORTRAIT_DATA = buildPortraitGallery();
// ──────────────────────────────────────────────────────────────────────────────

const PortraitsPage = ({ setActivePage, setShowOrderPopup }: { setActivePage: (page: string) => void, setShowOrderPopup: (show: boolean) => void }) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [filter, setFilter] = useState('ALL');
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  const categories = [
    { name: 'ANIMALS',       color: '#DB562E', hoverColor: '#FF7A50', shape: '60% 40% 30% 70% / 60% 30% 70% 40%' },
    { name: 'BEFORE & AFTER',color: '#3C6CA2', hoverColor: '#5A8CC2', shape: '70% 30% 30% 70% / 30% 70% 70% 30%' },
    { name: 'PEOPLE',        color: '#8DB7D2', hoverColor: '#A8D1ED', shape: '40% 60% 70% 30% / 40% 50% 60% 40%' },
    { name: 'OTHERS',        color: '#A5A198', hoverColor: '#C5C1B8', shape: '50% 50% 50% 50% / 50% 50% 50% 50%' },
    { name: 'ALL',           color: '#15191A', hoverColor: '#2A2F30', shape: '30% 70% 70% 30% / 30% 30% 70% 70%' },
  ];
  
  const allPortraits = useMemo(() => ALL_PORTRAIT_DATA, []);
  const activeCard = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const closeArtwork = () => {
    setSelectedId(null);
    activeCard.current?.focus({ preventScroll: true });
  };

  const filteredPortraits = filter === 'ALL' 
    ? allPortraits 
    : allPortraits.filter(p => p.category === filter);

  const handleFilterChange = (cat: string) => {
    if (cat === filter) return;
    setFilter(cat);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => setShowScrollTop(el.scrollTop > 300);
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const artworkOpen = selectedId !== null;
  useEffect(() => {
    if (artworkOpen) closeButton.current?.focus({ preventScroll: true });
  }, [artworkOpen]);

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto font-sans bg-bg relative scroll-smooth custom-scrollbar">
      <div className="w-full px-6 pt-8 max-[375px]:pt-6 md:px-10 md:pt-16 xl:pl-[104px] xl:pr-16 xl:pt-[108px]">
        <header className="grid gap-5 max-[375px]:gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(320px,390px)] xl:gap-16">
          <div className="lg:pt-2">
            <h1 className="text-[clamp(1.625rem,7vw,2rem)] font-bold uppercase leading-[0.98] tracking-[-0.055em] text-ink max-[375px]:text-[1.45rem] md:text-4xl lg:text-[clamp(2.25rem,4.15vw,4.5rem)]">
              Custom Pet <span className="lg:block">Portraits</span>
            </h1>
            <p className="mt-3 max-w-[29rem] text-pretty text-[15px] leading-relaxed text-ink/80 lg:mt-5 lg:text-[17px]">
              Send me a favorite photo and I’ll turn it into a hand-drawn digital portrait. You’ll receive a high-resolution file.
            </p>
          </div>

          <section aria-label="Portrait pricing and ordering" className="border border-ink/10 bg-white/30 p-5 max-[375px]:p-4 md:max-w-md lg:max-w-none lg:p-6 xl:p-7">
            <dl aria-label="Portrait prices in US dollars" className="grid grid-cols-3 divide-x divide-ink/10">
              {[
                { label: '1 pet', price: '$80' },
                { label: '2 pets', price: '$120' },
                { label: '3 pets', price: '$160' },
              ].map(({ label, price }) => (
                <div key={label} className="flex min-w-0 flex-col items-center gap-1 text-center">
                  <dt className="text-xs font-medium text-ink/70 md:text-sm">{label}</dt>
                  <dd className="text-xl font-normal leading-none tracking-tight text-ink xl:text-2xl">{price}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => setShowOrderPopup(true)}
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[color:color-mix(in_srgb,var(--color-accent-orange)_88%,var(--color-ink))] px-5 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-[color:color-mix(in_srgb,var(--color-accent-orange)_78%,var(--color-ink))] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-orange lg:min-h-[52px]"
            >
              Request a Portrait Quote <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
            </button>
            <p className="mt-3 text-center text-xs leading-snug text-ink/70">
              USD direct studio pricing (no platform fees). Prints and shipping quoted separately.
            </p>
            <p className="mt-2 text-center">
              <a
                href={ETSY_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-ink underline decoration-accent-orange/60 underline-offset-4 transition-colors hover:text-accent-orange"
              >
                Prefer instant checkout? Shop on Etsy →
              </a>
            </p>
            <details className="group mt-2.5 text-center">
              <summary className="mx-auto flex min-h-6 w-fit cursor-pointer list-none items-center gap-1.5 text-xs font-normal text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink [&::-webkit-details-marker]:hidden">
                What’s included &amp; how to order <ChevronDown size={14} className="transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-3 space-y-2 border-t border-ink/10 pt-3 text-left text-sm leading-relaxed text-ink/80">
                <p>Includes high-resolution artwork for personal use. A print-ready PNG or JPG is available on request.</p>
                <p>Tell me about your pet and attach reference photos to your inquiry email. I’ll confirm the quote, revisions and turnaround. Once you confirm, I’ll send a separate payment invoice.</p>
              </div>
            </details>
          </section>
        </header>

        <div className="mt-5 mb-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t max-[375px]:gap-x-2 border-ink/10 pt-3 lg:mt-8 lg:mb-4 lg:pt-4">
          <h2 id="portrait-gallery-label" className="text-lg font-semibold tracking-tight text-ink lg:text-2xl">Portrait gallery</h2>
            {/* Balloon Navigation */}
            <div className="flex items-center gap-2.5 max-[375px]:gap-1.5 md:gap-4">
              <span className="hidden text-xs font-medium text-ink/70 sm:inline">Filter</span>
              {categories.map((cat) => (
                <div key={cat.name} className="relative group">
                  <motion.button
                    type="button"
                    aria-label={`Filter: ${cat.name}`}
                    aria-pressed={filter === cat.name}
                    onClick={() => handleFilterChange(cat.name)}
                    whileHover={{ 
                      scale: 1.4, 
                      rotate: [0, -10, 10, 0],
                      backgroundColor: cat.hoverColor 
                    }}
                    whileTap={{ scale: 0.9 }}
                    className={`size-5 md:size-7 transition-all shadow-md relative fuzzy ${
                      filter === cat.name ? 'ring-2 ring-offset-4 ring-ink/40' : 'hover:ring-2 hover:ring-offset-2 hover:ring-ink/10'
                    }`}
                    style={{ 
                      backgroundColor: cat.color,
                      borderRadius: cat.shape
                    }}
                  >
                    {filter === cat.name && (
                      <motion.div 
                        layoutId="active-filter"
                        className="absolute inset-0 bg-white/20"
                        style={{ borderRadius: cat.shape }}
                      />
                    )}
                  </motion.button>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] bg-ink text-bg px-2 py-1 rounded shadow-xl">
                      {cat.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        
        <section aria-labelledby="portrait-gallery-label" className="[container-type:inline-size]">
          <div className="grid grid-cols-2 gap-3 auto-rows-[calc((100cqw_-_0.75rem)/2)] md:grid-cols-3 md:gap-4 md:auto-rows-[calc((100cqw_-_2rem)/3)] xl:grid-cols-5 xl:auto-rows-[calc((100cqw_-_4rem)/5)]">
            {filteredPortraits.map((p, index) => (
              <motion.button
                type="button"
                key={p.id}
                aria-label={`View ${p.title}`}
                onClick={(event) => { activeCard.current = event.currentTarget; setSelectedId(p.id); }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                whileHover={{ y: -4, zIndex: 10 }}
                className={`group cursor-pointer relative overflow-hidden bg-ink/5 text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-accent-orange ${
                  p.isComparison ? 'col-span-2 row-span-2' : p.isLarge ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <div className="w-full h-full relative overflow-hidden">
                  {p.isComparison ? (
                    <div className="flex h-full w-full relative">
                      <div className="w-1/2 h-full relative overflow-hidden border-r border-white/10">
                        <img src={p.photoSrc} alt="Original" loading="lazy" decoding="async" className="w-full h-full object-cover grayscale" />
                      </div>
                      <div className="w-1/2 h-full relative overflow-hidden">
                        <img src={p.artSrc} alt="Illustration" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute top-2 left-2 bg-accent-orange text-[7px] text-white px-1.5 py-0.5 rounded-full uppercase font-bold tracking-widest">B&A</div>
                    </div>
                  ) : p.type === 'video' ? (
                    <video
                      src={p.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={p.src}
                      alt={p.title}
                      loading={index < 4 ? 'eager' : 'lazy'}
                      fetchPriority={index < 4 ? 'high' : 'auto'}
                      decoding="async"
                      className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-ink/80 via-transparent to-transparent flex flex-col justify-end p-4">
                    <p className="text-[7px] text-white/60 uppercase tracking-[0.3em] mb-1">{p.category}</p>
                    <p className="text-[10px] text-white font-bold uppercase tracking-tighter">{p.title}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Scroll to top button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              aria-label="Back to top"
              onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
              className="fixed bottom-8 right-8 z-[50] w-12 h-12 bg-ink text-bg rounded-full flex items-center justify-center shadow-xl hover:bg-accent-orange transition-colors"
            >
              <ChevronDown size={20} className="rotate-180" />
            </motion.button>
          )}
        </AnimatePresence>

      </div>

      {/* Lightbox / Expanded View */}
      <AnimatePresence>
        {selectedId && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-20 bg-bg/98 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Artwork preview"
            onClick={closeArtwork}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.stopPropagation();
                closeArtwork();
              }
            }}
          >
            {/* Navigation Buttons */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = filteredPortraits.findIndex(p => p.id === selectedId);
                const prevIndex = (currentIndex - 1 + filteredPortraits.length) % filteredPortraits.length;
                setSelectedId(filteredPortraits[prevIndex].id);
              }}
              className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 p-4 hover:bg-ink/5 rounded-full transition-all z-[110] group"
            >
              <ChevronLeft size={32} className="text-ink/20 group-hover:text-ink transition-colors" />
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = filteredPortraits.findIndex(p => p.id === selectedId);
                const nextIndex = (currentIndex + 1) % filteredPortraits.length;
                setSelectedId(filteredPortraits[nextIndex].id);
              }}
              className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 p-4 hover:bg-ink/5 rounded-full transition-all z-[110] group"
            >
              <ChevronRight size={32} className="text-ink/20 group-hover:text-ink transition-colors" />
            </button>

            <motion.div 
              layoutId={`portrait-${selectedId}`}
              className="relative max-w-6xl w-full bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row md:h-[85vh] max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                ref={closeButton}
                type="button"
                aria-label="Close artwork preview"
                onClick={closeArtwork}
                className="absolute top-3 right-3 z-30 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-ink shadow-sm hover:bg-bg md:top-6 md:right-6"
              >
                <X size={18} aria-hidden="true" /> Close
              </button>
              
              <div className="w-full md:w-3/5 h-[40vh] md:h-auto overflow-hidden bg-ink/5">
                {(() => {
                  const sel = allPortraits.find(p => p.id === selectedId);
                  if (!sel) return null;
                  if (sel.isComparison) return <BeforeAfterSlider photoSrc={sel.photoSrc} artSrc={sel.artSrc} />;
                  if (sel.type === 'video') return <video src={sel.src} autoPlay loop muted playsInline className="w-full h-full object-cover" />;
                  return <img src={sel.src} alt="Selected Portrait" className="w-full h-full object-contain" />;
                })()}
              </div>
              
              <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col h-full overflow-y-auto bg-white custom-scrollbar">
                <div className="mb-8">
                  <h3 className="text-[10px] uppercase tracking-[0.4em] text-[#999] mb-2">
                    {allPortraits.find(p => p.id === selectedId)?.category}
                  </h3>
                  <h2 className="text-4xl md:text-5xl font-bold uppercase leading-tight tracking-tighter mb-6">
                    {allPortraits.find(p => p.id === selectedId)?.title}
                  </h2>

                  <button 
                    onClick={() => {
                      setShowOrderPopup(true);
                    }}
                    className="w-full py-4 bg-[#DB562E] text-white uppercase text-[11px] font-bold tracking-[0.2em] hover:bg-ink transition-all shadow-lg flex items-center justify-center gap-3 mb-8"
                  >
                    REQUEST A PORTRAIT QUOTE →
                  </button>
                  
                  <div className="space-y-4 border-t border-b border-ink/5 py-6 mb-8">
                    {[
                      { label: 'Type', value: 'Custom Digital Pet Portrait' },
                      { label: 'Pricing', value: '1 Pet $80 / 2 Pets $120 / 3 Pets $160' },
                      { label: 'Format', value: 'Print-ready PNG or JPG upon request' },
                      { label: 'Turnaround', value: 'Digital delivery date confirmed in your quote' },
                      { label: 'Usage', value: 'Personal use rights included (Perfect for prints, frames, or gifts)' },
                      { label: 'Includes', value: 'High-resolution digital file; physical print quoted separately' }
                    ].map((row) => (
                      <div key={row.label} className="flex flex-col gap-0.5">
                        <span className="text-[8px] uppercase text-ink/40 tracking-[0.2em] font-bold">{row.label}</span>
                        <span className="text-[11px] font-medium tracking-tight text-ink">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 mb-12">
                  {[
                    { 
                      id: 'Art', 
                      title: 'Modern Minimalist Tribute', 
                      content: 'Turn your beloved companion into a contemporary piece of art. Each portrait is carefully hand-drawn from your pet’s photo, capturing their spirit in a clean, minimalist style that fits beautifully into modern home decor.' 
                    },
                    { 
                      id: 'HowItWorks', 
                      title: 'How It Works', 
                      content: (
                        <ul className="space-y-3">
                          <li><span className="font-bold uppercase text-[9px] tracking-widest block mb-1">Inquiry</span> Share your idea and review the quote before confirming.</li>
                          <li><span className="font-bold uppercase text-[9px] tracking-widest block mb-1">Photos</span> Attach one or more photos to your inquiry email.</li>
                          <li><span className="font-bold uppercase text-[9px] tracking-widest block mb-1">Creation</span> Yuqi hand-draws your custom illustration in her signature style.</li>
                          <li><span className="font-bold uppercase text-[9px] tracking-widest block mb-1">Delivery</span> Receive your high-resolution digital artwork, ready for printing or sharing.</li>
                        </ul>
                      )
                    },
                    { 
                      id: 'Notes', 
                      title: 'Important Notes', 
                      content: (
                        <div className="space-y-2 italic">
                          <p>"Portrait pricing is based on the number of pets: 1 pet $80, 2 pets $120, 3 pets $160."</p>
                          <p>"Background colors and minor details are artistically adjusted to ensure the best minimalist result."</p>
                        </div>
                      )
                    }
                  ].map((item) => (
                    <div key={item.id} className="border-b border-ink/5">
                      <div 
                        onMouseEnter={() => setActiveAccordion(item.id)}
                        className="w-full py-4 flex justify-between items-center text-[11px] font-bold uppercase tracking-[0.2em] hover:text-accent-orange transition-colors cursor-default"
                      >
                        {item.title}
                        <ChevronDown 
                          size={14} 
                          className={`transition-transform duration-300 ${activeAccordion === item.id ? 'rotate-180' : ''}`} 
                        />
                      </div>
                      <AnimatePresence>
                        {activeAccordion === item.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="pb-6 text-xs leading-relaxed text-[#444]">
                              {item.content}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>

                <div className="p-8 border-t border-ink/5 bg-white">
                  <p className="text-center text-[10px] leading-relaxed text-[#444] italic px-4">
                    "Each soul is unique. Whether you prefer a digital keepsake or a physical window silhouette, Yuqi tailors every line to your companion's spirit."
                  </p>
                  <p className="text-center mt-4 text-[8px] uppercase tracking-[0.2em] text-[#999] font-bold">
                    📍 SEATTLE, WASHINGTON
                  </p>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

const WindowArtPage = ({ onInquiry }: { onInquiry: () => void }) => {
  const [slide, setSlide] = React.useState(0);
  const [direction, setDirection] = React.useState(1);

  const slides = [
    {
      title: 'Personal, Not Generic',
      text: "A silhouette inspired by your pet’s posture, ears, or other details you love.",
      img: '/images/window art/PersonalNotGeneric.png',
    },
    {
      title: 'Made for Everyday Spaces',
      text: 'Made as a small decorative piece for an indoor space. Tell me where you’d like to display it so we can discuss the fit.',
      img: '/images/window art/MadeforEverydaySpaces.png',
    },
    {
      title: 'A Closer Look',
      text: 'See the finish, texture and silhouette of a finished 3D-printed window piece in motion.',
      video: '/images/window-art/material-detail.mp4',
      poster: '/images/window-art/material-poster.jpg',
    },
  ];

  const goTo = (next: number) => {
    setDirection(next > slide ? 1 : -1);
    setSlide(next);
  };

  const sizes = [
    { label: 'Small', size: '12cm', price: '$45', dim: 44 },
    { label: 'Medium', size: '17cm', price: '$60', dim: 62 },
    { label: 'Large', size: '25cm', price: '$75', dim: 88 },
  ];

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? '55%' : '-55%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? '-55%' : '55%', opacity: 0 }),
  };

  return (
    <div className="h-full overflow-y-auto font-sans bg-bg custom-scrollbar pb-24">
      <div className="w-full pt-24 md:pt-[138px] px-6 md:pl-[104px] md:pr-16">

        {/* ── TITLE ── */}
        <div className="mb-8 md:mb-16">
          <PageTitle text="Custom Window Art" />
          <div className="w-full h-[1px] bg-ink/5 mt-6 md:mt-8" />
        </div>

        {/* ── MAIN LAYOUT ── */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

          {/* Left: description + sizes + CTA */}
          <div className="lg:w-1/3 flex flex-col items-start gap-10">
            <p className="text-sm md:text-base leading-relaxed text-ink/60 max-w-sm">
              A physical, made-to-order 3D-printed silhouette inspired by your pet, for an indoor window or display. Share a photo of the spot if you’d like help choosing a size or placement. I’ll confirm the material, finish, display and care instructions for your piece before you order.
            </p>

            {/* Sizes */}
            <div className="w-full">
              <p className="text-[9px] uppercase tracking-[0.4em] font-bold text-ink/35 mb-6">Choose Your Size</p>
              <div className="flex items-end gap-8 mb-1">
                {sizes.map((s) => (
                  <div key={s.label} className="flex flex-col items-start gap-2">
                    <div
                      className="bg-ink/6 rounded-sm flex items-center justify-center relative"
                      style={{ width: s.dim, height: s.dim }}
                    >
                      <AnimalFace
                        type={s.label === 'Small' ? 'CAT' : s.label === 'Medium' ? 'DOG' : 'SMILE'}
                        color="#DB562E"
                        size={s.dim * 0.55}
                      />
                    </div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-ink/60">{s.label} · {s.size}</p>
                    <p className="text-xs font-bold text-ink">{s.price}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs leading-relaxed text-ink/70">Sizes are approximate. Prices are in USD. I’ll confirm the finished dimensions and quote shipping or discuss Seattle pickup before you order.</p>

            {/* CTA */}
            <div className="flex flex-col items-start gap-3">
              <button
                onClick={onInquiry}
                className="flex px-10 py-5 bg-ink text-bg uppercase text-[10px] font-bold tracking-[0.4em] hover:bg-accent-orange transition-all rounded-full items-center gap-3 w-fit"
              >
                Request a Window Art Quote <ArrowRight size={14} />
              </button>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#DB562E] uppercase pl-10">
                From $45
              </span>
              <span className="text-[9px] text-ink/30 uppercase tracking-widest pl-10">
                Lead time confirmed in your quote
              </span>
              <a
                href={ETSY_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pl-10 pt-1 whitespace-nowrap text-xs font-medium text-ink/80 underline decoration-accent-orange/60 underline-offset-4 transition-colors hover:text-accent-orange"
              >
                Or shop window art on Etsy →
              </a>
            </div>
          </div>

          {/* Right: carousel */}
          <div className="lg:w-2/3 flex flex-col gap-0">

            {/* Image */}
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-ink/5">
              <AnimatePresence custom={direction} mode="wait">
                {slides[slide].video ? (
                  <motion.video
                    key={slide}
                    src={slides[slide].video}
                    poster={slides[slide].poster}
                    aria-label="Window art material detail"
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    onAnimationStart={phase => {
                      if (phase === 'exit') {
                        const video = document.querySelector<HTMLVideoElement>('video[aria-label="Window art material detail"]');
                        video?.pause();
                      }
                    }}
                    transition={{ duration: 0.4, ease: [0.32, 0, 0.67, 0] }}
                    className="absolute inset-0 h-full w-full bg-ink/5 object-contain"
                  />
                ) : <motion.img
                  key={slide}
                  src={slides[slide].img}
                  alt={slides[slide].title}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.32, 0, 0.67, 0] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />}
              </AnimatePresence>
            </div>

            {/* Text + nav bar below media */}
            <div className="flex items-start justify-between gap-8 pt-6 border-t border-ink/8 mt-0">
              <div className="flex-1 min-h-[80px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-2"
                  >
                    <p className="text-[8px] uppercase tracking-[0.4em] font-bold text-ink/30">
                      {String(slide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                    </p>
                    <h3 className="text-lg md:text-xl font-bold tracking-tight text-ink">
                      {slides[slide].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink/55 max-w-md">
                      {slides[slide].text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Prev / Next */}
              <div className="flex gap-2 flex-shrink-0 pt-1">
                <button
                  onClick={() => goTo((slide - 1 + slides.length) % slides.length)}
                  className="w-10 h-10 border border-ink/15 hover:border-ink/50 flex items-center justify-center transition-colors"
                  aria-label="Previous"
                >
                  <ArrowRight size={13} className="rotate-180 text-ink/60" />
                </button>
                <button
                  onClick={() => goTo((slide + 1) % slides.length)}
                  className="w-10 h-10 border border-ink/15 hover:border-ink/50 flex items-center justify-center transition-colors"
                  aria-label="Next"
                >
                  <ArrowRight size={13} className="text-ink/60" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

const CommissionPage = ({ setShowOrderPopup, onCustomInquiry }: { setShowOrderPopup: (show: boolean) => void; onCustomInquiry: () => void }) => {
  const steps = [
    { 
      num: '01', 
      title: 'TELL ME WHAT YOU HAVE IN MIND',
      content: 'Tell me what you’d like to commission and how you plan to use it. For pet portraits, attach a few reference photos when you send your email.'
    },
    { 
      num: '02', 
      title: 'REVIEW YOUR QUOTE',
      content: 'I’ll confirm the artwork, price, estimated turnaround and delivery. For digital portraits, physical prints are quoted separately.'
    },
    { 
      num: '03', 
      title: 'CONFIRM & PAY',
      content: 'After you confirm the order, I’ll email a separate invoice through a payment provider. This website doesn’t collect payment.'
    }
  ];

  return (
    <div className="h-full overflow-y-auto font-sans bg-bg custom-scrollbar pb-24">
      <div className="w-full pt-24 md:pt-[138px] px-6 md:pl-[104px] md:pr-16">
        <div className="mb-8 md:mb-16">
          <PageTitle text="Commission Artwork" />
          <div className="w-full h-[1px] bg-ink/5 mt-6 md:mt-8" />
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          {/* Left Side: Intro & Action */}
          <div className="lg:w-1/3 flex flex-col items-start">
            <p className="text-sm md:text-base leading-relaxed text-ink/60 mb-12 max-w-sm text-left">
              Pet portraits are my specialty. I also make 3D-printed window art and take on custom illustration projects. Start with an inquiry; there’s nothing to pay today.
            </p>
            
            <div className="inline-grid max-w-full justify-items-stretch gap-3 self-start">
              <button
                onClick={() => setShowOrderPopup(true)}
                className="flex px-10 py-5 bg-ink text-bg uppercase text-[10px] font-bold tracking-[0.4em] hover:bg-accent-orange transition-all rounded-full items-center justify-center gap-3 w-full"
              >
                REQUEST A QUOTE <ArrowRight size={14} />
              </button>
              <p className="whitespace-nowrap px-1 text-center text-[9px] font-bold leading-relaxed tracking-[0.11em] text-[#DB562E] uppercase">
                <span className="inline-block whitespace-nowrap">Portraits from $80</span>{' · '}
                <span className="inline-block whitespace-nowrap">Window Art from $45</span>
              </p>
              <a
                href={ETSY_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-1 text-center text-xs font-medium text-ink/80 underline decoration-accent-orange/60 underline-offset-4 transition-colors hover:text-accent-orange"
              >
                Or order ready-made pieces on Etsy →
              </a>
            </div>
            <section aria-labelledby="other-commission-title" className="mt-10 w-full max-w-sm border-t border-ink/10 pt-6">
              <h3 id="other-commission-title" className="text-sm font-bold text-ink">Have something else in mind?</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                From fruit and vegetables to curious little creatures, I take on custom illustration projects for individuals and businesses. Pricing depends on the project and how the artwork will be used.
              </p>
              <button type="button" onClick={onCustomInquiry} className="mt-4 inline-block text-sm font-bold text-ink underline decoration-accent-orange underline-offset-4 hover:text-accent-orange">
                Ask about a custom illustration →
              </button>
              <ul aria-label="More illustration examples" className="mt-5 grid grid-cols-3 gap-2 md:gap-3">
                {[
                  { file: 'fruit-basket', alt: 'Orange fruit in a blue wire basket' },
                  { file: 'onion-character', alt: 'An orange onion character with blue leaves and a curling mouth' },
                  { file: 'wheeled-creature', alt: 'A curious orange creature with blue wheels' },
                  { file: 'blue-botanical', alt: 'Three spotted blue leaves against a cream background' },
                  { file: 'coastal-landscape', alt: 'White cliffs and blue water under an orange sky' },
                  { file: 'geometric-study', alt: 'Repeating geometric forms against an orange background' },
                ].map(({ file, alt }) => (
                  <li key={file}>
                    <img src={`/images/commission/${file}.jpg`} alt={alt} width={1800} height={1800} loading="lazy" decoding="async" className="aspect-square w-full object-contain" />
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Side: Steps */}
          <div className="lg:w-2/3">
            <div className="mb-12">
              <h3 className="text-[12px] uppercase tracking-[0.4em] font-bold text-accent-orange mb-8">Ready to collaborate?</h3>
              <div className="space-y-12">
                {steps.map((step, i) => (
                  <div key={i} className="group flex gap-8 md:gap-12 items-start border-b border-ink/5 pb-12 last:border-0">
                    <span className="text-4xl md:text-6xl font-bold text-ink/5 group-hover:text-accent-orange/20 transition-colors duration-500 leading-none">
                      {step.num}
                    </span>
                    <div className="space-y-3">
                      <h4 className="text-lg md:text-xl font-bold uppercase tracking-tight text-ink">{step.title}</h4>
                      <p className="text-sm md:text-base text-ink/60 leading-relaxed max-w-xl">
                        {step.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};

const BusinessPage = ({ onInquiry }: { onInquiry: () => void }) => {
  const tabs = [
    { 
      num: '01',
      id: 'Consultation', 
      label: 'CONSULTATION', 
      title: 'CONSULTATION.', 
      content: 'Tell me about your business, the space or use you have in mind, and your rough quantity and timing. I’ll reply to discuss what might work.',
      color: '#DB562E',
      timeline: 'Discussed with your quote',
      deliverables: 'Project scope and quote'
    },
    { 
      num: '02',
      id: 'Execution', 
      label: 'CREATION', 
      title: 'CREATION.', 
      content: 'We’ll agree on the design, format, and quantity before production. Depending on the project, the artwork may be digital illustration or a physical 3D-printed piece.',
      color: '#8DB7D2',
      timeline: 'Confirmed before production',
      deliverables: 'Custom Digital Illustration & 3D Printed Pieces'
    },
    { 
      num: '03',
      id: 'Partnership', 
      label: 'DELIVERY', 
      title: 'DELIVERY.', 
      color: '#3C6CA2', 
      content: "We’ll confirm delivery and any placement or care instructions for your artwork. After you confirm the order, I’ll send a separate invoice through a payment provider.",
      timeline: 'Varies by Project',
      deliverables: 'Delivery and display details'
    }
  ];

  return (
    <div className="h-full flex flex-col font-sans bg-bg overflow-y-auto custom-scrollbar pb-24">
      <div className="w-full pt-24 md:pt-[138px] px-6 md:pl-[104px] md:pr-16">
        <div className="mb-8 md:mb-16">
          <PageTitle text="Art for Your Space" />
          <div className="w-full h-[1px] bg-ink/5 mt-6 md:mt-8" />
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          {/* Left Side: Intro & Action */}
          <div className="lg:w-1/3">
            <p className="text-sm md:text-base leading-relaxed text-ink/60 mb-12 max-w-sm">
              I make custom illustrations and 3D-printed window art for your business. Tell me where the artwork would go and what you have in mind. A photo of the space is welcome, but not required.
            </p>
            
            <motion.button type="button" onClick={onInquiry}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block px-10 py-5 bg-ink text-bg uppercase text-[10px] font-bold tracking-[0.4em] hover:bg-accent-orange transition-all rounded-full"
            >
                Let’s talk about your project →
              </motion.button>
          </div>

          {/* Right Side: Mockups & Process */}
          <div className="lg:w-2/3">
            <section aria-labelledby="business-mockup-title" className="mb-14">
              <h3 id="business-mockup-title" className="text-[12px] uppercase tracking-[0.35em] font-bold text-accent-orange mb-3">Art in context</h3>
              <p className="mb-6 text-sm text-ink/65">A few ways to picture artwork in a space.</p>
              <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] items-start gap-5">
                <figure>
                  <img src="/images/business/cafe-counter-mockup.png" width={1254} height={1254} loading="lazy" decoding="async" alt="Framed blue raccoon illustration on a café counter, next to a coffee grinder and pastry display" className="block h-auto w-full rounded-xl" />
                  <figcaption className="mt-2 text-xs text-ink/65">Café counter · Concept mockup</figcaption>
                </figure>
                <figure>
                  <img src="/images/business/grooming-studio-mockup.png" width={1448} height={1086} loading="lazy" decoding="async" alt="A group of framed animal illustrations on the wall of a grooming studio reception" className="block h-auto w-full rounded-xl" />
                  <figcaption className="mt-2 text-xs text-ink/65">Grooming studio · Concept mockup</figcaption>
                </figure>
              </div>
            </section>
            <div className="mb-12">
              <h3 className="text-[12px] uppercase tracking-[0.4em] font-bold text-accent-orange mb-8">Service Process</h3>
              <div className="space-y-12">
                {tabs.map((tab, i) => (
                  <div key={i} className="group flex gap-8 md:gap-12 items-start border-b border-ink/5 pb-12 last:border-0">
                    <span className="text-4xl md:text-6xl font-bold text-ink/5 group-hover:text-accent-orange/20 transition-colors duration-500 leading-none">
                      {tab.num}
                    </span>
                    <div className="space-y-4 flex-1">
                      <h4 className="text-lg md:text-xl font-bold uppercase tracking-tight text-ink">{tab.label}</h4>
                      <p className="text-sm md:text-base text-ink/60 leading-relaxed max-w-xl">
                        {tab.content}
                      </p>
                      
                      <div className="pt-4 grid grid-cols-2 gap-6">
                        <div className="space-y-1">
                          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40">Timeline</p>
                          <p className="text-xs font-bold text-ink/80">{tab.timeline}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40">Deliverables</p>
                          <p className="text-xs font-bold text-ink/80">{tab.deliverables}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div className="bg-bg overflow-y-auto h-full custom-scrollbar">
    <div className="w-full pt-24 md:pt-[138px] px-6 md:pl-[104px] md:pr-16">
      <PageTitle text="About the Studio" />
      
      <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-start text-left">
        <div className="w-full md:w-[48%] aspect-square bg-ink/5 overflow-hidden shadow-sm relative group">
          <img
            src="/images/about-studio.jpg"
            alt="Yuqi's Studio"
            className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[3s]"
          />
          <div className="absolute inset-0 border-[10px] md:border-[20px] border-bg/20 pointer-events-none" />
        </div>
        <div className="w-full md:w-[55%]">
          <div className="space-y-8 md:space-y-12">
            <section className="relative pl-6 md:pl-0">
              <div className="absolute left-0 md:-left-8 top-0 w-1 h-full bg-accent-orange/20" />
              <h3 className="text-[12px] uppercase tracking-[0.4em] font-bold text-accent-orange mb-4">Vision.</h3>
              <p className="text-sm md:text-base leading-relaxed text-ink/60">
                The studio explores the connection between people and their animals through simple, modern artwork. Yuqi focuses on capturing the character of each pet in a clean, artistic way.
              </p>
            </section>

            <section className="relative pl-6 md:pl-0">
              <div className="absolute left-0 md:-left-8 top-0 w-1 h-full bg-accent-blue-light/20" />
              <h3 className="text-[12px] uppercase tracking-[0.4em] font-bold text-accent-orange mb-4">Artist.</h3>
              <p className="text-sm md:text-base leading-relaxed text-ink/60">
                Yuqi is an artist and designer based in Seattle. Her work combines digital illustration with paper-cut inspired design to create unique pieces for homes and businesses.
              </p>
            </section>

            <div className="pt-8 md:pt-12 border-t border-ink/10">
              <h3 className="text-[10px] md:text-[12px] uppercase tracking-[0.3em] font-bold mb-4 md:mb-6 text-ink/60">Studio Focus</h3>
              <div className="flex flex-wrap gap-x-4 md:gap-x-8 gap-y-3 md:gap-y-4 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-[#333]">
                <span className="flex items-center gap-2">BESPOKE DESIGN</span>
                <span className="text-ink/10">•</span>
                <span className="flex items-center gap-2">SEATTLE STUDIO</span>
                <span className="text-ink/10">•</span>
                <span className="text-ink/10">•</span>
                <span className="flex items-center gap-2">DIGITAL ILLUSTRATION & 3D PRINTING</span>
              </div>
            </div>

            <div className="pt-8 md:pt-12 border-t border-ink/10">
              <h3 className="text-[10px] md:text-[12px] uppercase tracking-[0.3em] font-bold mb-6 text-ink/60">Studio Mascots</h3>
              <div className="flex gap-8">
                <motion.div 
                  whileHover={{ y: -5, rotate: [0, -5, 5, 0] }}
                  className="flex flex-col items-center gap-2"
                >
                  <AnimalFace type="CAT" color="#DB562E" size={48} />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-ink/40">Mochi</span>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -5, rotate: [0, 5, -5, 0] }}
                  className="flex flex-col items-center gap-2"
                >
                  <AnimalFace type="DOG" color="#3C6CA2" size={48} />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-ink/40">Bento</span>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [activePage, setActivePageState] = useState(() => (
    typeof window === 'undefined' ? 'HOME' : getPageFromPath(window.location.pathname)
  ));
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const [inquiry, setInquiry] = useState<InquiryKind | null>(null);
  const openPortraitInquiry = () => setInquiry('portrait');
  const setActivePage = (page: string) => {
    setActivePageState(page);
    const path = PAGE_PATHS[page] || '/';
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({ page }, '', path);
    }
  };

  useEffect(() => {
    const seo = PAGE_SEO[activePage] || PAGE_SEO.HOME;
    const route = PAGE_PATHS[activePage] || '/';
    document.title = seo.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seo.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`);
    }
  }, [activePage]);

  useEffect(() => {
    const handlePopState = () => {
      setActivePageState(getPageFromPath(window.location.pathname));
      setIsMobileMenuOpen(false);
      setActiveOverlay(null);
      setInquiry(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderContent = () => {
    switch (activePage) {
      case 'HOME':
        return <ShapesCanvas setActivePage={setActivePage} />;
      case 'PORTRAITS':
        return <PortraitsPage setActivePage={setActivePage} setShowOrderPopup={openPortraitInquiry} />;
      case 'WINDOW ART':
        return <WindowArtPage onInquiry={() => setInquiry('window-art')} />;
      case 'COMMISSION':
        return <CommissionPage setShowOrderPopup={openPortraitInquiry} onCustomInquiry={() => setInquiry('custom-illustration')} />;
      case 'FOR BUSINESS':
        return <BusinessPage onInquiry={() => setInquiry('business')} />;
      case 'ABOUT':
        return <AboutPage />;
      default:
        return <ShapesCanvas setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-[100dvh] w-full bg-bg text-ink overflow-hidden">

      <FloatingCompanion />
      
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 md:p-6 landscape:p-2 landscape:px-6 border-b border-ink/5 bg-bg z-[60]">
        <button 
          onClick={() => setActivePage('HOME')}
          className="text-lg landscape:text-base font-bold tracking-tighter uppercase"
        >
          YUQI'S ART
        </button>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open menu"
          className="p-2"
        >
          <Menu size={20} className="landscape:w-4 landscape:h-4" />
        </button>
      </header>

      {/* Footer Overlays - Glassmorphism Popups */}
      <AnimatePresence>
        {activeOverlay && (
          <>
            {/* Backdrop for mobile */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveOverlay(null)}
              className="fixed inset-0 z-[90] bg-ink/5 backdrop-blur-[2px]"
            />
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed bottom-10 md:bottom-24 left-4 right-4 md:left-[300px] md:right-auto z-[100] md:w-[450px] max-h-[78dvh] overflow-y-auto bg-[#F2EEE6]/98 md:bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-6 md:p-8 pointer-events-auto"
            >
              <button 
                onClick={() => setActiveOverlay(null)}
                className="absolute top-4 right-4 p-4 md:p-2 hover:bg-ink/5 rounded-full transition-colors z-50"
              >
                <X size={24} className="md:w-5 md:h-5" />
              </button>
              
              {activeOverlay === 'Location' && (
              <div className="space-y-6">
                <div className="flex gap-6 items-center border-b border-ink/5 pb-6">
                  <div className="w-1/4 aspect-square bg-ink/5 overflow-hidden rounded-lg">
                    <img 
                      src="https://picsum.photos/seed/seattle-minimal/400/400?grayscale&blur=2" 
                      alt="Seattle Minimal" 
                      className="w-full h-full object-cover opacity-60"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="w-3/4">
                    <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40 mb-1">Location</h2>
                    <h3 className="text-lg font-bold uppercase tracking-widest text-ink">Base in Seattle</h3>
                    <p className="text-[11px] leading-relaxed text-ink/70 mt-2">
                      Yuqi Studio is located in Seattle, WA. We take pride in being a local creative hub for the Pacific Northwest pet community.
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <h4 className="text-[9px] font-bold uppercase tracking-[0.2em] text-ink/40">Local Pickup</h4>
                    <p className="text-[10px] leading-relaxed text-ink/70">
                      Ask about Seattle pickup when you inquire. I’ll confirm pickup details before you order.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[9px] font-bold uppercase tracking-[0.2em] text-ink/40">Shipping & Digital Delivery</h4>
                    <p className="text-[10px] leading-relaxed text-ink/70">
                      Portraits are delivered digitally. For physical pieces, share your destination so I can confirm availability, cost and timing.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeOverlay === 'FAQ' && (
              <div className="space-y-6">
                <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">FAQ</h2>
                <div className="space-y-4">
                  {[
                    { 
                      q: "What are the pricing options?", 
                      a: (
                        <div className="space-y-1 mt-1">
                          <p>Portraits: $80 (1 pet) / $120 (2 pets) / $160 (3 pets)</p>
                          <p>Window Art: $45 (12cm) / $60 (17cm) / $75 (25cm)</p>
                        </div>
                      )
                    },
                    { 
                      q: "What photos should I prepare?", 
                      a: <>Clear photos with natural lighting work best. For <span className="font-bold">Digital Portraits</span>, one favorite photo is enough, and extra references are welcome. For <span className="font-bold">Window Art</span>, please share <span className="font-bold">2</span>-<span className="font-bold">5</span> clear photos to capture your companion's unique silhouette.</> 
                    },
                    { 
                      q: "What is the expected turnaround time?", 
                      a: <>I’ll confirm the estimated turnaround with your quote. If you need it for a gift or an event, include your date in the inquiry.</>
                    },
                    { 
                      q: "Can you ship a physical piece?",
                      a: <>Send your city and postal code. I’ll confirm available shipping or pickup options and include any cost in the quote.</>
                    },
                    { 
                      q: "Can I request a custom color or size?", 
                      a: <>Tell me the approximate dimensions or color you have in mind. I’ll confirm what’s possible before you commit.</>
                    },
                    { 
                      q: "How do I install Window Art?", 
                      a: <>Tell me about the surface and where you’d like to display the piece. I’ll confirm a suitable placement and provide care instructions for your piece.</>
                    },
                    { 
                      q: "How do I pay?",
                      a: <>You’ll receive a separate invoice from a payment provider after you confirm the order and total. You won’t enter payment information on this site.</>
                    }
                  ].map((faq, i) => (
                    <div key={i} className="space-y-1.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-ink/90">{faq.q}</p>
                      <div className="text-[10px] leading-relaxed text-ink/70">{faq.a}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeOverlay === 'Credits' && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">Design & Art</h2>
                  <p className="text-[10px] leading-relaxed text-ink/70">
                    All artwork, window displays, and website design by Yuqi.
                  </p>
                </div>
                <div className="space-y-1">
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">Technology</h2>
                  <p className="text-[10px] leading-relaxed text-ink/70">
                    Illustration and 3D-printed art from an independent Seattle studio.
                  </p>
                </div>
                <div className="space-y-1 pt-2">
                  <p className="text-[9px] uppercase tracking-widest text-ink/30 font-bold">
                    © 2026 Yuqi Studio. All rights reserved.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
      </AnimatePresence>


      {/* Sidebar - Responsive */}
      <aside className={`fixed inset-0 md:fixed md:top-0 md:left-0 md:bottom-0 w-full md:w-[280px] flex-shrink-0 z-[70] border-r border-ink/5 ${isMobileMenuOpen ? 'block' : 'hidden md:block'}`}>
        <Sidebar 
          activePage={activePage} 
          setActivePage={setActivePage} 
          isOpen={isMobileMenuOpen} 
          setIsOpen={setIsMobileMenuOpen}
          setActiveOverlay={setActiveOverlay}
          onContact={() => setInquiry('general')}
        />
      </aside>

      {/* Main Content - Expanded */}
      <main className="flex-1 relative overflow-hidden md:ml-[280px]">
        <motion.div
          key={activePage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-full"
        >
          {renderContent()}
        </motion.div>
      </main>

      {inquiry && <InquiryDialog kind={inquiry} onClose={() => setInquiry(null)} />}
    </div>
  );
}
