import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Image as ImageIcon, 
  Calendar, 
  Star, 
  Gift, 
  ChevronRight, 
  Trophy, 
  PartyPopper, 
  Camera, 
  Gamepad2, 
  Ghost, 
  Smile, 
  Cake, 
  Mail, 
  Film,
  Sparkles
} from 'lucide-react';

// Shuru ki 6 photos "Memory Game" mein use hongi
const DEMO_IMAGES = [
  "/4.jpg",   
  "/3.jpg",   
  "/8.jpg",   
  "/9.jpg",  
  "/10.jpg", 
  "/7.jpg",   
  "/1.jpg",  
  "/2.jpg",   
  "/5.jpg",    
  "/6.jpg",   
  "/11.jpg",  
  "/12.jpg", 
];

const TIMELINE_EVENTS = [
  { year: "Dec 2022", title: "Fate Intervened", desc: "The month we finally found each other,not knowing that our bond will become this strong." },
  { year: "2023", title: "bestie cum sister from my side", desc: "living with and in Kaleshs' , solving each other problems, working together and seeing the group breaking." },
  { year: "2024", title: "Through Thick & Thin", desc: "You held my hand through the tough times. Forever grateful." },
  { year: "2025", title: "Still the Best", desc: "Celebrating another year of you being my favorite notification." }
];

const FUNNY_MESSAGES = [
  "Arey ruko zara, sabar karo! Pehle ye wala surprise toh dekh lo! 🤫",
  "Cheating nahi! Step by step hi aage badhna hai! 😤",
  "Oye! Jaldi kis baat ki hai? Pehle ye complete karo! 🛑",
  "No spoilers allowed! Sabr ka phal meetha hota hai! 🍬",
  "Access Denied! Pehle game/task poora karo! 🎮",
  "Itni jaldi kya hai? Birthday poora din chalega! 🎂",
  "Oops! Wrong way. Seedha rasta pakdo! 🙈"
];

const CustomAlert = ({ message, onClose }) => {
  if (!message) return null;
  
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl p-6 shadow-2xl max-w-sm w-full text-center border-4 border-pink-100 transform transition-all animate-bounce-in">
        <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🤫</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">No Cheating!</h3>
        <p className="text-gray-600 mb-6 font-medium">{message}</p>
        <button 
          onClick={onClose}
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform shadow-lg"
        >
          Okay, Sorry! 🙈
        </button>
      </div>
    </div>
  );
};

const Confetti = ({ active }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#FF69B4', '#FFD700', '#00BFFF', '#32CD32', '#FF4500'];

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 5 + 2,
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 2 - 1,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 5 - 2
      });
    }

    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y > canvas.height) p.y = -10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-50" />;
};

const SetupScreen = ({ onComplete }) => {
  const [name, setName] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl max-w-md w-full text-center">
        <Gift className="w-16 h-16 text-pink-500 mx-auto mb-4 animate-bounce" />
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Hey Bestie!</h1>
        <p className="text-gray-600 mb-6">A special birthday gift for a special person. Type your name to enter your birthday world!</p>
        <input
          type="text"
          placeholder="Name..."
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all mb-4 text-lg text-center"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && name && onComplete(name)}
        />
        <button
          onClick={() => name && onComplete(name)}
          disabled={!name}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          Open My Gift <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

const HomeView = ({ name, startConfetti, onNext }) => {
  const [buttonText, setButtonText] = useState("Make it Rain! 🌧️");

  const handleSurprise = () => {
    startConfetti();
    setButtonText("Enjoy the vibes! ✨");
    setTimeout(() => {
      onNext();
    }, 3500);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-8 animate-fade-in">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 blur-3xl opacity-30 rounded-full"></div>
        <h1 className="relative text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 leading-tight">
          Happy Birthday<br />{name}!
        </h1>
      </div>
      
      <p className="text-xl md:text-2xl text-gray-600 max-w-lg font-light">
        To my partner in crime, my therapist, and my favorite human. The world is better because you're in it.
      </p>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <button 
          onClick={handleSurprise}
          className="group relative px-8 py-4 bg-gray-900 text-white rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform overflow-hidden"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            <PartyPopper /> {buttonText}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </div>
  );
};

const GalleryView = ({ onNext }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="p-4 md:p-8 pb-24 animate-fade-in flex flex-col h-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2 flex-shrink-0">
        <Camera className="text-pink-500" /> Our Best Moments
      </h2>
      
      {/* PINTEREST STYLE LAYOUT (Columns instead of Grid) */}
      <div className="columns-2 md:columns-3 gap-4 space-y-4 overflow-y-auto pb-4 pr-2">
        {DEMO_IMAGES.map((src, idx) => (
          <div 
            key={idx} 
            onClick={() => setSelectedImage(src)}
            className="relative group overflow-hidden rounded-xl cursor-pointer shadow-md hover:shadow-xl transition-all break-inside-avoid"
          >
            <img 
              src={src} 
              alt={`Memory ${idx + 1}`} 
              className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Heart className="text-white fill-current animate-bounce" />
            </div>
          </div>
        ))}
        
        <div 
          onClick={onNext}
          className="break-inside-avoid aspect-square flex flex-col items-center justify-center bg-purple-50 rounded-xl cursor-pointer border-2 border-dashed border-purple-200 hover:bg-purple-100 hover:border-purple-400 transition-all group p-4 text-center"
        >
           <Film className="w-12 h-12 text-purple-400 group-hover:text-purple-600 mb-2" />
           <span className="text-sm font-bold text-purple-500">See Our Story</span>
        </div>
      </div>

      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <img 
            src={selectedImage} 
            alt="Full size" 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};

const TimelineView = ({ onNext }) => (
  <div className="p-4 md:p-8 pb-24 animate-fade-in max-w-2xl mx-auto flex flex-col h-full">
    <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-2 flex-shrink-0">
      <Calendar className="text-purple-500" /> How It Started
    </h2>
    <div className="relative border-l-4 border-purple-200 ml-3 space-y-12 overflow-y-auto pr-4">
      {TIMELINE_EVENTS.map((event, idx) => (
        <div key={idx} className="relative pl-8">
          <div className="absolute -left-[11px] top-1 w-6 h-6 bg-purple-500 rounded-full border-4 border-white shadow-md"></div>
          <span className="text-sm font-bold text-purple-500 tracking-wider uppercase mb-1 block">
            {event.year}
          </span>
          <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
          <p className="text-gray-600 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            {event.desc}
          </p>
        </div>
      ))}
      <div className="pt-8 pb-20 text-center">
          <p className="text-gray-400 italic">To be continued...</p>
          <button 
           onClick={onNext}
           className="mt-4 text-sm text-purple-500 hover:underline"
         >
            Back to Start
         </button>
      </div>
    </div>
  </div>
);

const GamesView = ({ onNext }) => {
  const [activeGame, setActiveGame] = useState(null);

  const MemoryGame = ({ onWin }) => {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [solved, setSolved] = useState([]);
    const [won, setWon] = useState(false);

    useEffect(() => {
      const gameCards = [...DEMO_IMAGES.slice(0, 6), ...DEMO_IMAGES.slice(0, 6)]
        .map((src, i) => ({ id: i, src }))
        .sort(() => Math.random() - 0.5);
      setCards(gameCards);
    }, []);

    useEffect(() => {
      if (flipped.length === 2) {
        const [first, second] = flipped;
        if (cards[first].src === cards[second].src) {
          setSolved([...solved, first, second]);
          setFlipped([]);
        } else {
          setTimeout(() => setFlipped([]), 1000);
        }
      }
    }, [flipped, cards, solved]);

    useEffect(() => {
      if (cards.length > 0 && solved.length === cards.length) {
        setWon(true);
        setTimeout(() => {
            onWin(); 
        }, 3000);
      }
    }, [solved, cards, onWin]);

    return (
      <div className="animate-fade-in w-full max-w-md mx-auto h-full flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Memory Lane</h3>
          <button onClick={() => setActiveGame(null)} className="text-sm text-gray-500 hover:text-gray-800">Exit</button>
        </div>
        
        {won ? (
          <div className="text-center py-12 flex-1 flex flex-col justify-center items-center">
            <Trophy className="w-24 h-24 text-yellow-400 mb-6 animate-bounce" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">You Won!</h3>
            <p className="text-gray-600">Unlocking your photo gallery...</p>
            <div className="mt-4 w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2 overflow-y-auto pb-4">
            {cards.map((card, idx) => (
              <div 
                key={card.id}
                onClick={() => !flipped.includes(idx) && !solved.includes(idx) && flipped.length < 2 && setFlipped([...flipped, idx])}
                className={`aspect-square rounded-lg cursor-pointer transition-all duration-300 transform ${
                  flipped.includes(idx) || solved.includes(idx) ? 'rotate-y-180 bg-white shadow-inner' : 'bg-gradient-to-br from-pink-400 to-purple-500 shadow-md'
                }`}
              >
                {(flipped.includes(idx) || solved.includes(idx)) ? (
                  <img src={card.src} alt="" className="w-full h-full object-cover rounded-lg p-1" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white opacity-50">
                    <Star size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const BalloonGame = () => {
    const [score, setScore] = useState(0);
    const [balloons, setBalloons] = useState([]);

    useEffect(() => {
      const interval = setInterval(() => {
        if (balloons.length < 8) {
          setBalloons(prev => [...prev, {
            id: Date.now(),
            x: Math.random() * 80 + 10,
            speed: Math.random() * 0.5 + 0.2,
            color: ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400'][Math.floor(Math.random() * 5)]
          }]);
        }
      }, 1000);
      return () => clearInterval(interval);
    }, [balloons]);

    const popBalloon = (id) => {
      setScore(s => s + 1);
      setBalloons(prev => prev.filter(b => b.id !== id));
    };

    return (
      <div className="animate-fade-in w-full h-[60vh] relative overflow-hidden bg-blue-50 rounded-2xl border-4 border-blue-200">
        <div className="absolute top-4 left-4 z-10 bg-white/80 p-2 rounded-lg font-bold shadow-sm">
          Score: {score}
        </div>
        <button 
          onClick={() => setActiveGame(null)} 
          className="absolute top-4 right-4 z-10 text-xs bg-gray-800 text-white px-3 py-1 rounded-full"
        >
          Exit
        </button>
        
        {balloons.map(b => (
          <div
            key={b.id}
            onClick={() => popBalloon(b.id)}
            className={`absolute w-16 h-20 rounded-t-full rounded-b-full cursor-pointer hover:opacity-80 transition-opacity ${b.color}`}
            style={{ 
              left: `${b.x}%`, 
              bottom: '-100px',
              animation: `floatUp ${5/b.speed}s linear forwards`
            }}
          >
            <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0.5 h-10 bg-gray-400"></div>
          </div>
        ))}
        <style>{`
          @keyframes floatUp {
            from { bottom: -100px; transform: rotate(0deg); }
            to { bottom: 120%; transform: rotate(10deg); }
          }
        `}</style>
      </div>
    );
  };

  return (
    <div className="p-4 md:p-8 pb-24 animate-fade-in h-full flex flex-col items-center justify-between">
      <div className="w-full flex flex-col items-center h-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2 flex-shrink-0">
          <Gamepad2 className="text-green-500" /> Birthday Arcade
        </h2>
        
        {!activeGame ? (
          <>
            <p className="text-gray-500 mb-8 text-center">Win the Memory Game to unlock the Gallery!</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
              <button 
                onClick={() => setActiveGame('memory')}
                className="p-6 bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl hover:scale-105 transition-transform text-left border-2 border-transparent hover:border-pink-300"
              >
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm">
                  <Ghost className="text-pink-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Memory Match</h3>
                <p className="text-sm text-gray-600 mt-2">Flip cards and match yours and our best moments.</p>
              </button>

              <button 
                onClick={() => setActiveGame('balloons')}
                className="p-6 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl hover:scale-105 transition-transform text-left border-2 border-transparent hover:border-blue-300"
              >
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm">
                  <Smile className="text-blue-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Balloon Pop</h3>
                <p className="text-sm text-gray-600 mt-2">Pop as many birthday balloons as you can!</p>
              </button>
            </div>
            
            <button 
              onClick={onNext}
              className="mt-12 text-gray-400 text-sm hover:text-gray-600 underline"
            >
              Skip to Photos (I'm bad at games 🙈)
            </button>
          </>
        ) : (
          <div className="w-full h-full">
            {activeGame === 'memory' && <MemoryGame onWin={onNext} />}
            {activeGame === 'balloons' && <BalloonGame />}
          </div>
        )}
      </div>
    </div>
  );
};

const CakeView = ({ startConfetti, onNext }) => {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);
  const [pieceEaten, setPieceEaten] = useState(false);

  const handleCandleClick = () => {
    if (!candlesBlown) {
      setCandlesBlown(true);
    }
  };

  const handleCakeClick = () => {
    if (candlesBlown && !cakeCut) {
      setCakeCut(true);
      startConfetti();
    }
  };

  const handlePieceClick = (e) => {
    e.stopPropagation();
    if (!pieceEaten) {
      setPieceEaten(true);
      setTimeout(() => {
        onNext();
      }, 2000);
    }
  };

  return (
    <div className={`p-8 pb-24 h-full flex flex-col items-center justify-center animate-fade-in relative overflow-hidden bg-white/50 transition-all duration-1000 ${pieceEaten ? 'opacity-0 scale-95' : 'opacity-100'}`}>
      <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-2">
        <Cake className="text-pink-500" /> Make a Wish!
      </h2>

      <div className="text-center mb-12 text-xl text-gray-600 font-medium">
        {!candlesBlown 
          ? <span className="animate-pulse">✨ Blow out the magic candle! ✨</span>
          : !cakeCut 
            ? "Now click the cake to slice it! 🔪" 
            : !pieceEaten 
              ? "Click the slice to eat it! 😋" 
              : "Delicious! Opening your letter..."}
      </div>

      <div className="relative mt-20 group select-none" onClick={candlesBlown ? handleCakeClick : undefined}>
        
        <div 
          onClick={(e) => { e.stopPropagation(); handleCandleClick(); }}
          className={`absolute -top-32 left-1/2 -translate-x-1/2 transition-all duration-700 z-30 cursor-pointer ${candlesBlown ? 'opacity-0 scale-50' : 'opacity-100 hover:scale-110'}`}
        >
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 bg-yellow-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
           <div className="absolute -top-4 -left-4 animate-spin-slow"><Sparkles size={16} className="text-yellow-400" /></div>
           <div className="absolute top-4 -right-6 animate-bounce"><Sparkles size={12} className="text-yellow-300" /></div>

           <div className="relative">
             <div className="w-6 h-16 bg-gradient-to-t from-orange-500 via-yellow-400 to-white rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%] shadow-[0_0_20px_rgba(255,165,0,0.8)] animate-[flicker_0.1s_infinite_alternate]"></div>
             <div className="absolute top-8 left-1/2 -translate-x-1/2 w-1.5 h-6 bg-black opacity-30 blur-[1px]"></div>
           </div>
        </div>

        <div className={`absolute -top-16 left-1/2 -translate-x-1/2 w-4 h-20 bg-gradient-to-r from-yellow-100 via-white to-yellow-100 border border-gray-200 z-20 rounded-sm shadow-md ${candlesBlown && 'opacity-0 transition-opacity duration-1000 delay-500'}`}>
           <div className="w-full h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,rgba(212,175,55,0.3)_5px,rgba(212,175,55,0.3)_10px)]"></div>
        </div>


        <div className="relative transform hover:scale-[1.02] transition-transform duration-500">
          
          <div className="w-72 h-36 bg-[#3E2723] rounded-[50%] absolute -top-16 left-0 z-10 shadow-inner overflow-hidden border-b-4 border-[#281815]">
             <div className="absolute top-4 left-10 w-20 h-10 bg-white opacity-10 rounded-[50%] rotate-12 blur-md"></div>
             
             <div className="absolute top-4 left-4 grid grid-cols-3 gap-1">
               {[...Array(7)].map((_, i) => (
                 <div key={i} className="w-10 h-10 bg-gradient-to-br from-[#8D6E63] to-[#4E342E] rounded-full shadow-lg transform rotate-45 border border-[#3E2723] flex items-center justify-center">
                   <div className="w-6 h-6 border-2 border-[#3E2723] rounded-full opacity-30"></div>
                 </div>
               ))}
             </div>
          </div>
          
          <div className="w-72 h-40 bg-gradient-to-b from-[#3E2723] to-[#251614] rounded-b-3xl shadow-2xl relative flex flex-col justify-center overflow-hidden">
             <div className="absolute top-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
             
             <div className="absolute top-0 right-4 w-12 h-full bg-white opacity-5 blur-xl"></div>
          </div>

          <div 
             onClick={pieceEaten ? undefined : handlePieceClick}
             className={`absolute top-0 left-1/2 w-36 h-36 z-20 origin-bottom-left cursor-pointer
               transition-all duration-1000 ease-in-out
               ${cakeCut ? 'translate-x-12 translate-y-8 rotate-6' : 'opacity-0 pointer-events-none'}
               ${pieceEaten ? 'scale-0 opacity-0' : ''}
             `}
          >
             <div className="w-full h-full relative" style={{ transformStyle: 'preserve-3d' }}>
                <div className="absolute w-full h-40 bg-[#4E342E] origin-top-right transform -skew-y-12 shadow-lg overflow-hidden border-l border-[#3E2723]">
                   <div className="w-full h-4 bg-[#3E2723] mt-2"></div>
                   <div className="w-full h-12 bg-[#5D4037] opacity-90" style={{ backgroundImage: 'radial-gradient(#3E2723 10%, transparent 10%)', backgroundSize: '4px 4px' }}></div>
                   <div className="w-full h-4 bg-[#3E2723] shadow-inner"></div>
                   <div className="w-full h-12 bg-[#5D4037] opacity-90" style={{ backgroundImage: 'radial-gradient(#3E2723 10%, transparent 10%)', backgroundSize: '4px 4px' }}></div>
                   <div className="w-full h-full bg-[#5D4037]"></div>
                </div>
                
                <div className="absolute top-0 left-0 w-full h-full bg-[#5D4037] transform origin-bottom skew-x-[45deg] scale-y-[0.4] -translate-y-[80%] brightness-110"></div>
             </div>
          </div>
        </div>

        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-96 h-12 bg-gray-100 rounded-[50%] -z-10 shadow-xl border-b-4 border-gray-300"></div>
      </div>

      <style>{`
        @keyframes flicker {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.8; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

const LetterView = ({ name, onNext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setIsOpen(false);
    setTimeout(() => {
      onNext();
    }, 600);
  };

  return (
    <div className={`p-4 md:p-8 pb-24 h-full flex flex-col items-center justify-center animate-fade-in transition-all duration-700 ${isClosing ? 'opacity-0 -translate-y-20' : 'opacity-100'}`}>
      {!isOpen ? (
        <div 
          onClick={() => setIsOpen(true)}
          className="cursor-pointer group relative"
        >
          <div className="w-64 h-48 bg-pink-100 rounded-lg shadow-xl border-t-[30px] border-t-pink-200 border-l-[128px] border-l-pink-300 border-r-[128px] border-r-pink-300 border-b-[100px] border-b-pink-200 flex items-center justify-center group-hover:scale-105 transition-transform">
             <Heart className="text-red-500 absolute z-10 fill-current animate-pulse" size={40} />
          </div>
          <p className="text-center mt-8 text-gray-500 font-bold animate-bounce">Tap to open</p>
        </div>
      ) : (
        <div className="flex flex-col items-center w-full">
          <div className="max-w-xl w-full bg-[#fffcf5] p-8 md:p-12 shadow-2xl rounded-sm relative animate-fade-in font-serif">
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 font-bold"
              title="Close & Continue"
            >
              ✕
            </button>
            
            <div className="border-b-2 border-pink-200 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Dear {name},</h2>
            </div>
            
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed italic">
              <p>
                Sabse pehle to <strong>Happy Happy Birthday!</strong> 🎂
              </p>
              <p>
                Yaar, sach bataun to tere jaisa dost milna bohot mushkil hai. Tu vo insaan hai jiske saath main paaglon ki tarah hass sakti hoon, aur bina kuch bole shant reh kar bhi comfortable feel karti hoon.
              </p>
              <p>
                Meri zindagi mein aane ke liye, meri har bakwaas sunne ke liye, hamesha mujhe support aur motivate karne k liye aur mere bure time mein mera saath dene ke liye - Thank You. 
              </p>
              <p>
                Main bhagwan se bas yahi pray karti hoon ki ye saal aur aane waale har saal tere liye khushiyan laaye, tu jo chahe wo tujhe mile. Tu best hai yaar!
              </p>
              <p>
                Love youu so muchh! Enjoy your special day to the fullest! 🎉🎈,
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 text-right font-bold text-pink-600 text-xl">
               From your Chhoti/Chhota don ❤️
            </div>
          </div>
          <p className="mt-6 text-gray-400 text-sm">Click 'X' to seal the letter</p>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [friendName, setFriendName] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [confettiActive, setConfettiActive] = useState(false);
  const [alertMessage, setAlertMessage] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    
    audioRef.current = new Audio("Happy Birthday.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
  }, []);

  useEffect(() => {
    if (confettiActive) {
      const timer = setTimeout(() => setConfettiActive(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [confettiActive]);

  const triggerConfetti = () => {
    setConfettiActive(true);
  };

  const startMusic = () => {
      if (audioRef.current) {
          audioRef.current.play().catch(e => console.log("Audio play blocked until interaction"));
      }
  };

  const handleNext = (nextTab) => {
    
    if (nextTab === 'home') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0; 
        audioRef.current.play(); 
      }
    }
    setActiveTab(nextTab);
    window.scrollTo(0,0);
  };

  const handleNavClick = (id) => {
    if (id === activeTab) return; 
    const randomMsg = FUNNY_MESSAGES[Math.floor(Math.random() * FUNNY_MESSAGES.length)];
    setAlertMessage(randomMsg);
  };

  if (!friendName) {
    return <SetupScreen onComplete={(name) => {
      setFriendName(name);
      startMusic(); 
      triggerConfetti();
    }} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeView name={friendName} startConfetti={triggerConfetti} onNext={() => handleNext('cake')} />;
      case 'cake': return <CakeView startConfetti={triggerConfetti} onNext={() => handleNext('letter')} />;
      case 'letter': return <LetterView name={friendName} onNext={() => handleNext('games')} />;
      case 'games': return <GamesView onNext={() => handleNext('gallery')} />;
      case 'gallery': return <GalleryView onNext={() => handleNext('timeline')} />;
      case 'timeline': return <TimelineView onNext={() => handleNext('home')} />;
      default: return <HomeView name={friendName} startConfetti={triggerConfetti} onNext={() => handleNext('cake')} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-pink-200 overflow-x-hidden">
      <Confetti active={confettiActive} />
      
      <CustomAlert 
        message={alertMessage} 
        onClose={() => setAlertMessage(null)} 
      />

      <main className="h-screen overflow-y-auto pb-24 md:pb-0 md:pl-20">
        {renderContent()}
      </main>

      {/* Navbar Locked */}
      <nav className="fixed bottom-0 left-0 right-0 md:top-0 md:right-auto md:w-20 md:h-screen bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.05)] md:shadow-[4px_0_20px_rgba(0,0,0,0.05)] z-40 flex md:flex-col justify-around md:justify-center items-center p-2 md:space-y-6">
        {[
          { id: 'home', icon: Star, label: 'Home', color: 'text-yellow-500' },
          { id: 'cake', icon: Cake, label: 'Cake', color: 'text-pink-600' },
          { id: 'letter', icon: Mail, label: 'Letter', color: 'text-red-500' },
          { id: 'games', icon: Gamepad2, label: 'Arcade', color: 'text-green-500' },
          { id: 'gallery', icon: ImageIcon, label: 'Photos', color: 'text-purple-500' },
          { id: 'timeline', icon: Calendar, label: 'Timeline', color: 'text-blue-500' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className={`p-2 rounded-2xl transition-all duration-300 flex flex-col items-center gap-1 w-14 md:w-auto ${
              activeTab === item.id 
                ? `${item.color} bg-gray-100 scale-110 shadow-sm opacity-100` 
                : 'text-gray-400 hover:bg-gray-50 cursor-not-allowed'
            }`}
          >
            <item.icon size={22} strokeWidth={activeTab === item.id ? 2.5 : 2} />
            <span className="text-[9px] md:hidden font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* --- MODIFIED CONFETTI BUTTON START --- */}
      <div className="fixed top-4 right-4 z-50 flex items-center group">
        
        {/* Hover Message (Tooltip) */}
        <div className="absolute right-full mr-3 bg-white px-4 py-2 rounded-xl shadow-xl text-pink-600 font-bold text-sm whitespace-nowrap opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
          Click me everytime you do something! 🎉
          {/* Chhota sa arrow pointing to button */}
          <div className="absolute top-1/2 -right-2 -translate-y-1/2 border-8 border-transparent border-l-white"></div>
        </div>

        {/* Bada Button */}
        <button 
          onClick={triggerConfetti}
          className="bg-white/90 backdrop-blur-sm p-4 md:p-5 rounded-full shadow-2xl text-pink-500 transition-all duration-300 hover:scale-110 hover:rotate-12 hover:bg-pink-50 border-4 border-pink-100 animate-bounce"
        >
          <PartyPopper size={32} strokeWidth={2.5} className="animate-pulse" />
        </button>
      </div>
      {/* --- MODIFIED CONFETTI BUTTON END --- */}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        @keyframes bounce-in {
          0% { transform: scale(0.8); opacity: 0; }
          60% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); }
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}