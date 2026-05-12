import React, { useState, useEffect, useRef } from "react";
import {
  Heart,
  Cloud,
  Wind,
  Sparkles,
  VolumeX,
  ArrowRight,
  BookOpen,
  Calendar,
  Gift,
  Camera,
  MapPin,
  Smile,
  Send,
  Sparkle,
  Music,
  Play,
  Pause
} from "lucide-react";

// Types
interface Butterfly {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  delay: string;
  wishText?: string;
}

interface CloudObject {
  id: number;
  scale: number;
  opacity: number;
  top: number;
  duration: number;
  delay: number;
}

interface WishMessage {
  id: number;
  sender: string;
  message: string;
  tag: string;
  date: string;
}

export default function App() {
  // Navigation / Progression State
  const [hasOpened, setHasOpened] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [activeTab, setActiveTab] = useState<"puisi" | "harapan" | "galeri">("puisi");

  // Interactive states
  const [butterflies, setButterflies] = useState<Butterfly[]>([]);
  const [customWish, setCustomWish] = useState("");
  const [unlockedMessages, setUnlockedMessages] = useState<number[]>([]);
  const [dailyAffirmation, setDailyAffirmation] = useState("");
  const [clinkCount, setClinkCount] = useState(0);

  // YouTube Iframe Player Ref
  const ytPlayerRef = useRef<any>(null);
  const [isYtReady, setIsYtReady] = useState(false);

  // Countdown State to 25 Mei 2026
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPassed: false,
  });

  // Default wishes on the virtual bulletin board
  const [wishes, setWishes] = useState<WishMessage[]>([
    {
      id: 1,
      sender: "Semesta Baik",
      message: "Semoga langkahmu selalu dipeluk ketenangan, di bawah naungan awan-awan yang ramah dan angin yang membisikkan kedamaian.",
      tag: "Doa Terbaik",
      date: "25 Mei 2026"
    },
    {
      id: 2,
      sender: "Angin Gunung",
      message: "Sebagaimana kupu-kupu bermetamorfosis dalam kesabaran, semoga kedewasaan membawamu terbang tinggi tanpa melupakan bumi.",
      tag: "Metamorfosis",
      date: "25 Mei 2026"
    },
    {
      id: 3,
      sender: "Langit Biru",
      message: "Semoga senyummu secerah cakrawala pagi hari, menyapu mendung dan memberikan kehangatan bagi siapa pun yang memandang.",
      tag: "Kebahagiaan",
      date: "25 Mei 2026"
    }
  ]);

  // Generate background clouds
  const [staticClouds, setStaticClouds] = useState<CloudObject[]>([]);

  useEffect(() => {
    const clouds: CloudObject[] = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      scale: 0.6 + Math.random() * 0.8,
      opacity: 0.4 + Math.random() * 0.4,
      top: 10 + Math.random() * 60,
      duration: 60 + Math.random() * 60,
      delay: Math.random() * -60,
    }));
    setStaticClouds(clouds);
  }, []);

  // Countdown timer calculation
  useEffect(() => {
    const targetDate = new Date("May 25, 2026 00:00:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds, isPassed: false });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Set up YouTube Iframe API
  useEffect(() => {
    // Load YouTube Iframe Player API script
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName("script")[0];
    if (firstScriptTag && firstScriptTag.parentNode) {
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    // Set up global callback
    (window as any).onYouTubeIframeAPIReady = () => {
      ytPlayerRef.current = new (window as any).YT.Player("youtube-player", {
        height: "0",
        width: "0",
        videoId: "jia3fhBQ8qI",
        playerVars: {
          autoplay: 0,
          loop: 1,
          playlist: "jia3fhBQ8qI",
          controls: 0,
          showinfo: 0,
          rel: 0,
          modestbranding: 1
        },
        events: {
          onReady: () => {
            setIsYtReady(true);
          },
          onStateChange: (event: any) => {
            // YT.PlayerState.PLAYING = 1
            if (event.data === 1) {
              setIsPlayingMusic(true);
            } else {
              setIsPlayingMusic(false);
            }
          }
        }
      });
    };

    return () => {
      // Cleanup global callback
      (window as any).onYouTubeIframeAPIReady = null;
    };
  }, []);

  const startMusic = () => {
    if (ytPlayerRef.current && isYtReady) {
      ytPlayerRef.current.playVideo();
      setIsPlayingMusic(true);
    }
  };

  const stopMusic = () => {
    if (ytPlayerRef.current && isYtReady) {
      ytPlayerRef.current.pauseVideo();
      setIsPlayingMusic(false);
    }
  };

  const toggleMusic = () => {
    if (isPlayingMusic) {
      stopMusic();
    } else {
      startMusic();
    }
  };

  // Spawn butterflies on page interaction
  const handlePageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only spawn if we are in the main website
    if (!hasOpened) return;

    // Get click coords relative to the container
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const colors = [
      "from-sky-300 to-sky-100 shadow-sky-200",
      "from-cyan-300 to-sky-100 shadow-cyan-200",
      "from-blue-300 to-blue-100 shadow-blue-200",
      "from-indigo-300 to-sky-100 shadow-indigo-200"
    ];

    const wishes = [
      "Kebahagiaan Abadi ✨",
      "Mimpi yang Terwujud ☁️",
      "Kesehatan Prima 🌸",
      "Jiwa yang Tenang 🍃",
      "Langkah yang Berkah 🗺️",
      "Senyum yang Abadi 😊"
    ];

    const newButterfly: Butterfly = {
      id: Date.now(),
      x,
      y,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 15 + Math.random() * 25,
      delay: "0s",
      wishText: wishes[Math.floor(Math.random() * wishes.length)]
    };

    setButterflies((prev) => [...prev, newButterfly]);

    // Clean up butterfly after animation runs
    setTimeout(() => {
      setButterflies((prev) => prev.filter((b) => b.id !== newButterfly.id));
    }, 8000);
  };

  // Gentle quotes / Affirmations about sky & maturity
  const affirmations = [
    "Seperti langit biru yang selalu bersinar setelah hujan, semoga hatimu selalu menemukan jalan untuk bersinar kembali.",
    "Bumi memiliki sejuta bunga, namun langit memilih kupu-kupu untuk terbang membawa harapan terindahmu ke awan.",
    "Setiap kepakan sayap kupu-kupu mengajarkan bahwa keindahan sejati butuh kesabaran dan ruang untuk bertumbuh.",
    "Jadilah seperti awan putih: bebas berkelana, memberikan keteduhan bagi yang lelah, dan selalu anggun di segala cuaca.",
    "Hidup bukanlah perlombaan kecepatan, melainkan perjalanan melukis warna-warna indah di kanvas harimu sendiri.",
    "Lulu, di usia baru ini, semoga hatimu senantiasa dilapangkan seperti luasnya cakrawala tak berujung.",
    "Rangkullah dirimu sendiri. Kamu adalah mahakarya terbaik dari penciptaan alam semesta yang menakjubkan."
  ];

  const rollAffirmation = () => {
    const randomIdx = Math.floor(Math.random() * affirmations.length);
    setDailyAffirmation(affirmations[randomIdx]);
    setClinkCount(prev => prev + 1);
  };

  useEffect(() => {
    // Initial random quote
    rollAffirmation();
  }, []);

  // Post a new wish to the virtual bulletin
  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customWish.trim()) return;

    const newWish: WishMessage = {
      id: Date.now(),
      sender: "Lulu Berliana",
      message: customWish,
      tag: "Cita-cita & Doa",
      date: "25 Mei 2026"
    };

    setWishes((prev) => [newWish, ...prev]);
    setCustomWish("");
  };

  const toggleUnlockMessage = (id: number) => {
    if (unlockedMessages.includes(id)) {
      setUnlockedMessages((prev) => prev.filter((item) => item !== id));
    } else {
      setUnlockedMessages((prev) => [...prev, id]);
    }
  };

  // Open envelope and trigger sound automatically
  const handleOpenWebsite = () => {
    setHasOpened(true);
    // Attempt auto-playing sound
    setTimeout(() => {
      startMusic();
    }, 1000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky-300 via-sky-100 to-blue-50 text-sky-950 font-sans selection:bg-sky-200 selection:text-sky-900 transition-colors duration-500">
      
      {/* Invisible YouTube Iframe Container */}
      <div id="youtube-player" className="absolute w-0 h-0 opacity-0 pointer-events-none"></div>

      {/* Absolute Background Floating Clouds - Drifting across the screen */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {staticClouds.map((cloud) => (
          <div
            key={cloud.id}
            className="absolute opacity-20"
            style={{
              top: `${cloud.top}%`,
              transform: `scale(${cloud.scale})`,
              animation: `drift ${cloud.duration}s linear infinite`,
              animationDelay: `${cloud.delay}s`,
            }}
          >
            <div className="relative w-64 h-20 bg-white rounded-full filter blur-md">
              <div className="absolute -top-8 left-10 w-24 h-24 bg-white rounded-full"></div>
              <div className="absolute -top-12 left-24 w-32 h-32 bg-white rounded-full"></div>
              <div className="absolute -top-6 right-10 w-20 h-20 bg-white rounded-full"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Atmospheric Starry Twinkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-twinkle text-sky-200"
            style={{
              top: `${Math.random() * 90}%`,
              left: `${Math.random() * 95}%`,
              animationDelay: `${Math.random() * 4}s`,
              transform: `scale(${0.4 + Math.random() * 0.8})`
            }}
          >
            <Sparkle className="w-4 h-4 fill-sky-200 opacity-60" />
          </div>
        ))}
      </div>

      {/* Music and Audio Control Button - Floating Top Right */}
      {hasOpened && (
        <button
          onClick={toggleMusic}
          className="fixed top-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-card hover:bg-white/80 border border-sky-200/50 shadow-md shadow-sky-100/40 text-xs font-semibold text-sky-800 transition-all duration-300"
          title="Nyalakan Musik Semesta"
        >
          {isPlayingMusic ? (
            <>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Music className="w-4 h-4 animate-spin text-sky-600 duration-1000" />
              <span>Memutar Musik Lulu</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-sky-400" />
              <span>Putar Musik Utama</span>
            </>
          )}
        </button>
      )}

      {/* INTRO ENVELOPE COVER (Before opening website) */}
      {!hasOpened ? (
        <div className="relative min-h-screen flex items-center justify-center p-4 z-50 overflow-hidden">
          {/* Decorative Backdrops */}
          <div className="absolute w-[500px] h-[500px] bg-sky-200/40 rounded-full filter blur-3xl -top-10 -left-10 animate-pulse-soft"></div>
          <div className="absolute w-[450px] h-[450px] bg-indigo-200/30 rounded-full filter blur-3xl -bottom-10 -right-10 animate-pulse-soft"></div>

          <div className="w-full max-w-lg glass-card p-8 sm:p-12 rounded-3xl shadow-xl shadow-sky-200/50 border border-white/60 text-center relative z-10 transition-all duration-500 hover:shadow-2xl">
            {/* Top icon header */}
            <div className="relative inline-flex mb-6">
              <div className="absolute inset-0 bg-sky-200/50 rounded-full blur-xl scale-125"></div>
              <div className="relative bg-gradient-to-br from-sky-400 to-indigo-400 p-5 rounded-full text-white shadow-md">
                <Heart className="w-8 h-8 fill-white animate-pulse" />
              </div>
            </div>

            {/* Title & Header */}
            <h2 className="text-xs uppercase tracking-widest text-sky-600 font-bold mb-2">Sebuah Kiriman Istimewa</h2>
            <h1 className="font-serif-elegant text-2xl sm:text-3xl font-semibold text-sky-900 leading-snug mb-4">
              Untuk Lulu Berliana Putri
            </h1>
            
            <p className="text-sm sm:text-base text-sky-700/90 leading-relaxed mb-8 max-w-sm mx-auto">
              Satu halaman tenang berisikan langit biru, tarian kupu-kupu, dan larik puisi manis penyambut hari lahirmu yang indah.
            </p>

            {/* Preview Letter Seal */}
            <div className="border-t border-dashed border-sky-200 pt-6 mb-8 flex flex-col items-center">
              <div className="flex gap-2 items-center text-xs text-sky-500/80 mb-2 font-medium">
                <Calendar className="w-4 h-4 text-sky-400" />
                <span>25 Mei 2026</span>
                <span className="text-sky-300">•</span>
                <MapPin className="w-4 h-4 text-sky-400" />
                <span>Puncak Cakrawala</span>
              </div>
              <div className="flex gap-1.5 justify-center">
                <Cloud className="w-5 h-5 text-sky-300 animate-bounce" />
                <span className="text-xl">🦋</span>
                <Cloud className="w-5 h-5 text-sky-300 animate-bounce delay-150" />
              </div>
            </div>

            {/* Action Trigger */}
            <button
              onClick={handleOpenWebsite}
              className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-sky-500 via-sky-600 to-indigo-500 text-white font-semibold px-8 py-4 rounded-full shadow-lg shadow-sky-300 hover:shadow-xl hover:shadow-sky-400 hover:scale-[1.03] transition-all duration-300 active:scale-[0.98] cursor-pointer"
            >
              <span>Buka Surat Biru</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </button>
            
            <div className="mt-4 text-xxs text-sky-400">
              *Halaman akan memutar lagu syahdu pilihanmu secara otomatis
            </div>
          </div>
        </div>
      ) : (
        /* MAIN SITE CONTENT */
        <div onClick={handlePageClick} className="min-h-screen relative z-10 flex flex-col">
          
          {/* Custom Butterflies spawned by user's clicks */}
          {butterflies.map((b) => (
            <div
              key={b.id}
              className="absolute pointer-events-none z-50"
              style={{
                left: b.x - b.size / 2,
                top: b.y - b.size / 2,
              }}
            >
              {/* Vertical floating parent */}
              <div className="butterfly-flight relative flex flex-col items-center">
                {/* Visual wings wrapper */}
                <div 
                  className="flex justify-center items-center relative preserve-3d perspective-1000"
                  style={{ width: b.size, height: b.size }}
                >
                  {/* Left Wing */}
                  <div className={`absolute left-0 top-0 bottom-0 right-[50%] bg-gradient-to-r ${b.color} rounded-l-full butterfly-wing-left border-r border-white/20 shadow-md`}></div>
                  {/* Body */}
                  <div className="absolute w-[2px] h-[75%] bg-sky-900/60 rounded-full z-10"></div>
                  {/* Right Wing */}
                  <div className={`absolute right-0 top-0 bottom-0 left-[50%] bg-gradient-to-l ${b.color} rounded-r-full butterfly-wing-right border-l border-white/20 shadow-md`}></div>
                </div>
                {/* Tiny text box carried by butterfly */}
                {b.wishText && (
                  <div className="mt-1 px-2 py-0.5 whitespace-nowrap bg-white/95 rounded-full text-[9px] font-bold text-sky-800 shadow-sm border border-sky-200/50 scale-90 opacity-95 animate-pulse">
                    {b.wishText}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* MAIN HERO LANDING HEADER */}
          <header className="container mx-auto px-4 pt-16 pb-12 text-center max-w-4xl relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-sky-200/40 rounded-full blur-3xl -z-10 animate-pulse-soft"></div>
            
            {/* Soft decorative flower/cloud ring */}
            <div className="inline-flex items-center gap-1.5 px-4.5 py-1.5 rounded-full bg-white/80 border border-sky-100 text-xs font-semibold text-sky-600/90 shadow-sm mb-6 animate-float-gentle">
              <Cloud className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              <span>Hari Istimewa • 25 Mei 2026</span>
              <span className="text-sky-300">•</span>
              <span className="flex items-center gap-0.5 text-sky-500">
                Lulu Berliana <Sparkles className="w-3 h-3 text-sky-400 fill-sky-400" />
              </span>
            </div>

            <h1 className="font-serif-elegant text-4xl sm:text-6xl font-extrabold tracking-tight text-sky-950 leading-tight mb-4 text-glow-sky">
              Dirgahayu, <br className="sm:hidden" />
              <span className="bg-gradient-to-r from-sky-600 via-sky-700 to-indigo-600 bg-clip-text text-transparent">
                Lulu Berliana Putri
              </span>
            </h1>

            <p className="text-base sm:text-lg text-sky-700/80 max-w-xl mx-auto leading-relaxed mb-6 font-light">
              Selamat datang pada hari di mana semesta merajut awan kelabu menjadi biru yang syahdu, serta membimbing sayap-sayap kupu-kupu menari merayakan kelahiranmu.
            </p>

            {/* Custom Music Cassette Display inside Header for easy playback control */}
            <div className="inline-flex items-center gap-3 bg-white/90 border border-sky-200/60 p-2.5 px-5 rounded-2xl shadow-sm mb-10 max-w-sm mx-auto text-left">
              <div className="p-3 bg-gradient-to-br from-sky-500 to-blue-500 rounded-xl text-white shadow-sm flex items-center justify-center">
                <Music className={`w-5 h-5 ${isPlayingMusic ? "animate-spin duration-3000" : ""}`} />
              </div>
              <div className="flex-1 min-w-0 pr-2">
                <div className="text-xxs uppercase tracking-widest font-bold text-sky-400">Musik Latar Pilihanmu</div>
                <div className="text-xs font-bold text-sky-900 truncate">Symphony of Harmony - Peaceful</div>
                <div className="text-[10px] text-sky-500 font-medium">Bekerja Melalui YouTube Audio</div>
              </div>
              <button 
                onClick={toggleMusic} 
                className="p-2 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-700 transition"
              >
                {isPlayingMusic ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-sky-700" />}
              </button>
            </div>

            {/* COUNTDOWN TIMER COMPONENT */}
            <div className="max-w-2xl mx-auto glass-card p-6 sm:p-8 rounded-3xl border border-white/65 shadow-lg shadow-sky-100/40 mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
                <span className="text-xs uppercase tracking-wider font-semibold text-sky-500">
                  {countdown.isPassed ? "Telah Tiba di Hari Lahirmu" : "Menghitung Hari Bahagia"}
                </span>
              </div>

              {countdown.isPassed ? (
                <div className="text-center">
                  <div className="font-romantic text-5xl text-sky-700 mb-2">Selamat Ulang Tahun, Lulu!</div>
                  <p className="text-xs text-sky-500">Langkah barumu dimulai hari ini, 25 Mei 2026</p>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-md mx-auto">
                  <div className="bg-white/85 p-3 sm:p-4 rounded-2xl border border-sky-100 shadow-sm text-center">
                    <div className="text-xl sm:text-3xl font-bold text-sky-800">{countdown.days}</div>
                    <div className="text-[10px] sm:text-xs text-sky-500 uppercase tracking-wider font-medium">Hari</div>
                  </div>
                  <div className="bg-white/85 p-3 sm:p-4 rounded-2xl border border-sky-100 shadow-sm text-center">
                    <div className="text-xl sm:text-3xl font-bold text-sky-800">{countdown.hours}</div>
                    <div className="text-[10px] sm:text-xs text-sky-500 uppercase tracking-wider font-medium">Jam</div>
                  </div>
                  <div className="bg-white/85 p-3 sm:p-4 rounded-2xl border border-sky-100 shadow-sm text-center">
                    <div className="text-xl sm:text-3xl font-bold text-sky-800">{countdown.minutes}</div>
                    <div className="text-[10px] sm:text-xs text-sky-500 uppercase tracking-wider font-medium">Menit</div>
                  </div>
                  <div className="bg-white/85 p-3 sm:p-4 rounded-2xl border border-sky-100 shadow-sm text-center">
                    <div className="text-xl sm:text-3xl font-bold text-sky-800">{countdown.seconds}</div>
                    <div className="text-[10px] sm:text-xs text-sky-500 uppercase tracking-wider font-medium">Detik</div>
                  </div>
                </div>
              )}
            </div>

            {/* Click Anywhere Tip */}
            <div className="inline-flex items-center gap-2 text-xxs sm:text-xs text-sky-500/70 bg-sky-100/50 px-3.5 py-1.5 rounded-full border border-sky-200/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span>Ketuk di bagian layar mana saja untuk menerbangkan Kupu-Kupu Doa!</span>
            </div>
          </header>

          {/* TABULAR NAVIGATION */}
          <main className="container mx-auto px-4 pb-20 max-w-4xl flex-grow">
            <div className="flex justify-center gap-1.5 p-1 bg-sky-100/60 rounded-full max-w-md mx-auto mb-12 border border-sky-200/40 backdrop-blur-sm">
              <button
                onClick={() => setActiveTab("puisi")}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === "puisi"
                    ? "bg-white text-sky-800 shadow-sm"
                    : "text-sky-600 hover:text-sky-800"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Puisi Biru</span>
              </button>
              <button
                onClick={() => setActiveTab("harapan")}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === "harapan"
                    ? "bg-white text-sky-800 shadow-sm"
                    : "text-sky-600 hover:text-sky-800"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Doa & Harapan</span>
              </button>
              <button
                onClick={() => setActiveTab("galeri")}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === "galeri"
                    ? "bg-white text-sky-800 shadow-sm"
                    : "text-sky-600 hover:text-sky-800"
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>Memori Awan</span>
              </button>
            </div>

            {/* TAB CONTENT: POETRY (Puisi Manis Bermajas) */}
            {activeTab === "puisi" && (
              <div className="space-y-8 animate-fade-in">
                <div className="glass-card rounded-3xl overflow-hidden border border-white/75 shadow-xl shadow-sky-100/30">
                  <div className="grid md:grid-cols-12">
                    {/* Left Column: Side Graphic Decor */}
                    <div className="md:col-span-5 relative min-h-[250px] md:min-h-full bg-gradient-to-br from-sky-400 to-blue-500 overflow-hidden">
                      <img
                        src="public/images/poetic_desk.jpg"
                        alt="Vintage poetic desk"
                        className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-sky-950/80 via-sky-950/30 to-transparent p-8 flex flex-col justify-end text-white">
                        <div className="font-romantic text-4xl text-sky-200 mb-1">Cakrawala Lulu</div>
                        <p className="text-xs text-sky-100/80 leading-relaxed font-light">
                          Sebuah metafora tentang waktu, langit yang selalu teduh menampung lara, dan kupu-kupu yang berbisik tentang indahnya menjadi dewasa.
                        </p>
                      </div>
                    </div>

                    {/* Right Column: The Poem */}
                    <div className="md:col-span-7 p-8 sm:p-12 relative flex flex-col justify-center">
                      <div className="absolute top-6 right-6 opacity-10">
                        <Wind className="w-24 h-24 text-sky-900" />
                      </div>

                      {/* Header Title */}
                      <div className="flex items-center gap-2 text-sky-500 mb-6 text-xs uppercase tracking-widest font-semibold">
                        <span>Antologi Hari Lahir</span>
                        <div className="w-6 h-[1px] bg-sky-300"></div>
                      </div>

                      {/* Poem Title */}
                      <h3 className="font-serif-elegant text-2xl sm:text-3xl font-bold text-sky-900 mb-8 leading-tight">
                        Symphony di Langit Mayapada
                      </h3>

                      {/* Poetry Body - Sweet Metaphors (Majas Personifikasi & Metafora Tanpa Alay) */}
                      <div className="font-serif-elegant text-base sm:text-[17px] text-sky-850 space-y-6 leading-relaxed italic">
                        <p>
                          Di atas kanvas langit yang melukis kepasrahan biru,<br />
                          awan-awan berarak, menganyam jemari angin yang berbisik merdu.<br />
                          Mereka bernyanyi tentang sesosok jiwa yang lahir di rahim waktu,<br />
                          membawa keteduhan bagi sunyi, menghalau mendung yang sempat sendu.
                        </p>
                        <p>
                          Lulu, sayap-sayap kupu-kupu tak pernah salah membaca peta arah,<br />
                          meski badai kecil terkadang melipat tekad dan membuat goyah.<br />
                          Di setiap kerlip matamu, ada gugusan bintang yang enggan menyerah,<br />
                          menanti untuk mekar menjadi kejutan indah di esok yang cerah.
                        </p>
                        <p>
                          Hari ini, biarkan ufuk timur melukis senyum manis di wajahmu,<br />
                          dan biarkan bumi merayakan bertambahnya usia dengan syahdu.<br />
                          Sebab bagiku, engkaulah awan putih yang melengkapi birunya hariku,<br />
                          dan keindahan metamorfosis terbaik yang disaksikan semesta tak jemu.
                        </p>
                      </div>

                      {/* Sign off and divider */}
                      <div className="border-t border-sky-100 mt-8 pt-6 flex items-center justify-between">
                        <div className="text-xs text-sky-500/80">
                          Ditulis dengan ketulusan penuh makna<br />
                          <span className="font-semibold text-sky-600">Mei 2026</span>
                        </div>
                        <div className="font-romantic text-3xl text-indigo-500 select-none">
                          Lulu Berliana Putri
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Poetry Meaning / Diksi Section */}
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border border-sky-200/50 shadow-sm hover:-translate-y-1 transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 mb-4">
                      <Cloud className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-sky-900 mb-2">Majas Awan Putih</h4>
                    <p className="text-xs text-sky-700/85 leading-relaxed font-light">
                      Awan digambarkan memiliki jemari ramah yang menganyam mimpi, melambangkan sosok Lulu yang membawa ketenangan bagi orang di sekitarnya.
                    </p>
                  </div>

                  <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border border-sky-200/50 shadow-sm hover:-translate-y-1 transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 mb-4">
                      <Wind className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-sky-900 mb-2">Metamorfosis Harapan</h4>
                    <p className="text-xs text-sky-700/85 leading-relaxed font-light">
                      Kupu-kupu mewakili kedewasaan yang anggun. Proses tumbuh kembang yang sabar hingga akhirnya terbang membawa berjuta harapan indah.
                    </p>
                  </div>

                  <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border border-sky-200/50 shadow-sm hover:-translate-y-1 transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 mb-4">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-sky-900 mb-2">Gugusan Bintang Sunyi</h4>
                    <p className="text-xs text-sky-700/85 leading-relaxed font-light">
                      Mata sebagai pelita keteguhan. Sebuah majas asosiasi bahwa tekad dan jiwa Lulu selalu bersinar meskipun sedang menghadapi rintangan sunyi.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: WISHES & DOAS (Doa & Harapan) */}
            {activeTab === "harapan" && (
              <div className="space-y-8 animate-fade-in">
                
                {/* Daily Affirmation generator widget */}
                <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/85 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 w-32 h-32 bg-sky-200/30 rounded-full blur-2xl"></div>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <span className="text-xxs uppercase tracking-widest font-bold text-sky-500 block mb-1">Afirmasi Semesta Hari Ini</span>
                      <h3 className="font-serif-elegant text-xl font-bold text-sky-900">Pesan Pengingat Untuk Lulu</h3>
                    </div>
                    <button
                      onClick={rollAffirmation}
                      className="inline-flex items-center gap-2 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200/60 px-4 py-2 rounded-full text-xs font-semibold shadow-sm transition-all duration-300 active:scale-[0.97]"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                      <span>Ambil Pesan Baru</span>
                    </button>
                  </div>

                  <div className="bg-white/90 p-6 rounded-2xl border border-sky-100 relative min-h-[100px] flex items-center justify-center text-center">
                    <div className="absolute top-3 left-4 text-sky-200 text-5xl font-serif select-none pointer-events-none">“</div>
                    <p className="font-serif-elegant text-base sm:text-lg text-sky-850 italic relative z-10 leading-relaxed px-4">
                      {dailyAffirmation || "Menghubungkan sinyal-sinyal baik di cakrawala..."}
                    </p>
                    <div className="absolute bottom-3 right-4 text-sky-200 text-5xl font-serif select-none pointer-events-none">”</div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xxs text-sky-500/80 px-2">
                    <span>*Dapat ditarik sesukamu demi menyebarkan energi positif</span>
                    <span>Sudah ditarik: {clinkCount} kali</span>
                  </div>
                </div>

                {/* Write your own wish box */}
                <div className="grid md:grid-cols-12 gap-8">
                  {/* Wishing Board */}
                  <div className="md:col-span-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sky-900 text-sm tracking-wider uppercase">Papan Harapan Semesta ({wishes.length})</h4>
                      <span className="text-xxs text-sky-500">Virtual Wishing Board</span>
                    </div>

                    <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
                      {wishes.map((wish) => (
                        <div
                          key={wish.id}
                          className="bg-white/75 p-5 rounded-2xl border border-sky-200/40 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-sky-800">{wish.sender}</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[10px] font-semibold">
                              {wish.tag}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-sky-700/90 leading-relaxed font-light mb-2">
                            {wish.message}
                          </p>
                          <div className="text-[10px] text-sky-400 font-medium">
                            {wish.date}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Wish Submission Form */}
                  <div className="md:col-span-5">
                    <div className="bg-sky-200/35 p-6 rounded-3xl border border-sky-200/60 sticky top-4">
                      <h4 className="font-serif-elegant text-lg font-bold text-sky-900 mb-2">Tuliskan Doamu</h4>
                      <p className="text-xs text-sky-700/80 leading-relaxed mb-4">
                        Tulis impian, doa, atau cita-citamu untuk 25 Mei 2026 ini. Anggaplah tulisan ini sebagai benih yang diterbangkan oleh angin ke awan biru.
                      </p>

                      <form onSubmit={handleAddWish} className="space-y-4">
                        <div>
                          <textarea
                            value={customWish}
                            onChange={(e) => setCustomWish(e.target.value)}
                            placeholder="Tuliskan doamu di sini... (contoh: Semoga selalu dikelilingi kedamaian)"
                            className="w-full h-28 px-4 py-3 rounded-2xl bg-white border border-sky-200 text-xs text-sky-950 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent placeholder:text-sky-300 resize-none"
                            maxLength={250}
                          />
                          <div className="text-right text-[10px] text-sky-400 mt-1">
                            {customWish.length}/250 Karakter
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={!customWish.trim()}
                          className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 disabled:hover:bg-sky-600 text-white font-semibold text-xs py-3 rounded-full shadow-md shadow-sky-200 transition-all duration-300"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Terbangkan Harapan</span>
                        </button>
                      </form>

                      <div className="mt-4 pt-4 border-t border-sky-200/50 text-[10px] text-sky-500/80 text-center flex items-center justify-center gap-1.5">
                        <Smile className="w-3.5 h-3.5 text-sky-400" />
                        <span>Harapanmu akan disimpan di papan virtual ini secara aman.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: MEMORY CLOUDS GALLERY (Memori Awan) */}
            {activeTab === "galeri" && (
              <div className="space-y-8 animate-fade-in">
                <div className="text-center max-w-xl mx-auto mb-6">
                  <h3 className="font-serif-elegant text-2xl font-bold text-sky-900 mb-2">Bingkai Estetika Semesta</h3>
                  <p className="text-xs sm:text-sm text-sky-700/80 leading-relaxed font-light">
                    Menangkap sekilas keindahan alam, rona kedamaian, dan bait-bait rahasia yang terkunci di dalam kepakan sayap kupu-kupu.
                  </p>
                </div>

                {/* Elegant Polaroid and Letter Style Cards */}
                <div className="grid sm:grid-cols-3 gap-6">
                  
                  {/* Card 1 */}
                  <div className="bg-white p-4 pb-8 rounded-2xl shadow-md border border-sky-100 hover:rotate-1 hover:scale-[1.02] transition-all duration-300">
                    <div className="relative aspect-square overflow-hidden rounded-lg mb-4 bg-sky-100">
                      <img
                        src="public/images/sky_butterflies.jpg"
                        alt="Sky and butterflies"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm text-sky-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Cakrawala Pagi
                      </div>
                    </div>
                    <h5 className="font-serif-elegant font-bold text-sky-900 text-sm mb-1">Rona Langit Impian</h5>
                    <p className="text-xxs text-sky-500 mb-3">Foto 1 dari 3 • Atmosfer Damai</p>
                    <p className="text-xs text-sky-700 leading-relaxed font-light italic">
                      "Biarkan birunya langit mengikis kegundahan, dan tarian sayap memandu setiap impianmu menuju kenyataan."
                    </p>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white p-4 pb-8 rounded-2xl shadow-md border border-sky-100 hover:-rotate-1 hover:scale-[1.02] transition-all duration-300">
                    <div className="relative aspect-square overflow-hidden rounded-lg mb-4 bg-sky-100">
                      <img
                        src="public/images/garden_clouds.jpg"
                        alt="Cosmos garden"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm text-sky-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Kebun Kedamaian
                      </div>
                    </div>
                    <h5 className="font-serif-elegant font-bold text-sky-900 text-sm mb-1">Padang Harapan</h5>
                    <p className="text-xxs text-sky-500 mb-3">Foto 2 dari 3 • Alam Terbuka</p>
                    <p className="text-xs text-sky-700 leading-relaxed font-light italic">
                      "Di antara bunga-bunga yang mekar dalam kepasrahan, ada kekuatan lembut yang menyokong langkah barumu."
                    </p>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white p-4 pb-8 rounded-2xl shadow-md border border-sky-100 hover:rotate-2 hover:scale-[1.02] transition-all duration-300">
                    <div className="relative aspect-square overflow-hidden rounded-lg mb-4 bg-sky-100">
                      <img
                        src="public/images/poetic_desk.jpg"
                        alt="Poetic table"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm text-sky-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Meja Puisi
                      </div>
                    </div>
                    <h5 className="font-serif-elegant font-bold text-sky-900 text-sm mb-1">Goresan Pena Sunyi</h5>
                    <p className="text-xxs text-sky-500 mb-3">Foto 3 dari 3 • Lembar Kenangan</p>
                    <p className="text-xs text-sky-700 leading-relaxed font-light italic">
                      "Setiap huruf ditulis dengan rasa hormat atas ketangguhan hatimu. Teruslah berkarya di bawah naungan semesta."
                    </p>
                  </div>

                </div>

                {/* SECRET UNLOCKABLE BOXES (Interactive Gift Boxes) */}
                <div className="glass-card p-6 sm:p-8 rounded-3xl border border-sky-200/50 mt-12 text-center relative overflow-hidden">
                  <div className="absolute -top-10 -left-10 w-28 h-28 bg-indigo-200/20 rounded-full blur-xl"></div>
                  
                  <div className="relative z-10">
                    <div className="inline-flex p-3 rounded-full bg-sky-100 text-sky-600 mb-3">
                      <Gift className="w-6 h-6 " />
                    </div>
                    <h4 className="font-serif-elegant text-lg font-bold text-sky-900 mb-2">Kotak Surat Rahasia Semesta</h4>
                    <p className="text-xs text-sky-700/80 max-w-md mx-auto mb-6">
                      Ketuk pada amplop di bawah ini untuk mengunci atau membuka bungkusan kecil berisikan kejutan nasihat bijak tersembunyi.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                      
                      {/* Box 1 */}
                      <button
                        onClick={() => toggleUnlockMessage(1)}
                        className={`p-4 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden ${
                          unlockedMessages.includes(1)
                            ? "bg-white border-sky-300 shadow-sm"
                            : "bg-sky-50/50 hover:bg-sky-50 border-sky-200/60"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-sky-600 uppercase tracking-wider">Kotak 1</span>
                          <span className="text-xs">{unlockedMessages.includes(1) ? "🔓 Terbuka" : "🔒 Terkunci"}</span>
                        </div>
                        {unlockedMessages.includes(1) ? (
                          <p className="text-xs text-sky-700 leading-relaxed font-light animate-fade-in">
                            "Masa depan tidak menuntutmu sempurna, Lulu. Masa depan hanya memintamu untuk tetap melangkah dengan hati yang murni."
                          </p>
                        ) : (
                          <div className="text-xs text-sky-400 font-light italic">Ketuk untuk membuka nasihat tentang masa depan...</div>
                        )}
                      </button>

                      {/* Box 2 */}
                      <button
                        onClick={() => toggleUnlockMessage(2)}
                        className={`p-4 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden ${
                          unlockedMessages.includes(2)
                            ? "bg-white border-sky-300 shadow-sm"
                            : "bg-sky-50/50 hover:bg-sky-50 border-sky-200/60"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-sky-600 uppercase tracking-wider">Kotak 2</span>
                          <span className="text-xs">{unlockedMessages.includes(2) ? "🔓 Terbuka" : "🔒 Terkunci"}</span>
                        </div>
                        {unlockedMessages.includes(2) ? (
                          <p className="text-xs text-sky-700 leading-relaxed font-light animate-fade-in">
                            "Ketika awan tampak begitu gelap, ingatlah bahwa matahari di baliknya tidak pernah padam. Kamu dicintai lebih dari yang kamu tahu."
                          </p>
                        ) : (
                          <div className="text-xs text-sky-400 font-light italic">Ketuk untuk membuka nasihat tentang ketangguhan...</div>
                        )}
                      </button>

                      {/* Box 3 */}
                      <button
                        onClick={() => toggleUnlockMessage(3)}
                        className={`p-4 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden ${
                          unlockedMessages.includes(3)
                            ? "bg-white border-sky-300 shadow-sm"
                            : "bg-sky-50/50 hover:bg-sky-50 border-sky-200/60"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-sky-600 uppercase tracking-wider">Kotak 3</span>
                          <span className="text-xs">{unlockedMessages.includes(3) ? "🔓 Terbuka" : "🔒 Terkunci"}</span>
                        </div>
                        {unlockedMessages.includes(3) ? (
                          <p className="text-xs text-sky-700 leading-relaxed font-light animate-fade-in">
                            "Berhentilah membandingkan kepakan sayapmu dengan kupu-kupu lain. Kamu memiliki jalur terbang tersendiri yang sangat istimewa."
                          </p>
                        ) : (
                          <div className="text-xs text-sky-400 font-light italic">Ketuk untuk membuka nasihat tentang kedamaian diri...</div>
                        )}
                      </button>

                    </div>
                  </div>
                </div>
              </div>
            )}

          </main>

          {/* FOOTER SIGNATURE */}
          <footer className="mt-auto border-t border-sky-200/50 bg-white/40 backdrop-blur-md py-8 text-center relative z-10">
            <div className="container mx-auto px-4">
              <div className="flex justify-center gap-1.5 mb-3">
                <Cloud className="w-4 h-4 text-sky-400 animate-pulse" />
                <span className="text-xs font-semibold text-sky-600">Teriring Doa & Harapan</span>
                <Cloud className="w-4 h-4 text-sky-400 animate-pulse" />
              </div>
              <p className="text-xs text-sky-500 max-w-md mx-auto leading-relaxed">
                Dirancang khusus dengan cinta, penuh majas elegan, dan diksi manis bebas alay untuk merayakan bertambahnya usia Lulu Berliana Putri.
              </p>
              <div className="mt-4 text-[10px] text-sky-400 font-medium">
                © 25 Mei 2026 • Dirgahayu Lulu Berliana Putri
              </div>
            </div>
          </footer>

        </div>
      )}
    </div>
  );
}
