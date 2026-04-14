import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "./App.css";

const songs = [
  {
    id: 0,
    title: "Amor",
    artist: "Këkht Aräkh",
    src: "/songs/amor.mp3",
    cover: "/covers/pale-swordsman.png",
  },
  {
    id: 1,
    title: "Forever Night Castle of Love",
    artist: "Këkht Aräkh",
    src: "/songs/Forever Night Castle of Love.mp3",
    cover: "/covers/forever-night-castle-of-love.png",
  },
  {
    id: 2,
    title: "Eternal Martyr",
    artist: "Këkht Aräkh,Bladee",
    src: "/songs/eternal-martyr.mp3",
    cover: "/covers/eternal-martyr.png",
  },
  {
    id: 3,
    title: "Castle Spire",
    artist: "Curta'n Wall",
    src: "/songs/Castle-Spire.mp3",
    cover: "/covers/Castle-Spire.png",
  },
  {
    id: 4,
    title: "Stoic Crenellations",
    artist: "Curta'n Wall",
    src: "/songs/Stoic-Crenellations.mp3",
    cover: "/covers/Stoic-Crenellations.png",
  },
  {
    id: 5,
    title: "War",
    artist: "Burzum",
    src: "/songs/War.mp3",
    cover: "/covers/war.png",
  },
  {
    id: 6,
    title: "Dunkelheit",
    artist: "Burzum",
    src: "/songs/Dunkelheit.mp3",
    cover: "/covers/Dunkelheit.png",
  },
  {
    id: 7,
    title: "Mikasa",
    artist: "Veil Of Maya",
    src: "/songs/Mikasa.mp3",
    cover: "/covers/Mikasa.png",
  },
  {
    id: 8,
    title: "You Make Me Sick",
    artist: "DevilDriver",
    src: "/songs/You-Make-Me-Sick.mp3",
    cover: "/covers/You-Make-Me-Sick.png",
  },
  {
    id: 9,
    title: "Ozymandian",
    artist: "Hauntologist",
    src: "/songs/Ozymandian.mp3",
    cover: "/covers/Ozymandian.png",
  },
  {
    id: 10,
    title: "Transilvanian Hunger (Studio)",
    artist: "Darkthrone",
    src: "/songs/Transilvanian-Hunger-Studio.mp3",
    cover: "/covers/Transilvanian-Hunger-Studio.png",
  },
  {
    id: 11,
    title: "Exhaustion That Led To Collapse",
    artist: "Burial Etiquette",
    src: "/songs/Exhaustion-That-Led-To-Collapse.mp3",
    cover: "/covers/Exhaustion-That-Led-To-Collapse.png",
  },
  {
    id: 12,
    title: "Frustrated",
    artist: "Blade and Bath",
    src: "/songs/Frustrated.mp3",
    cover: "/covers/Frustrated.png",
  },
  {
    id: 13,
    title: "Tårar blir till blod, Pt. 1: A sad song of wintertime",
    artist: "VS--55, Këkht Aräkh",
    src: "/songs/Tarar-blir-till-blod-Pt-1-A-sad-song-of-wintertime.mp3",
    cover: "/covers/Tarar-blir-till-blod-Pt-1-A-sad-song-of-wintertime.png",
  },
  {
    id: 14,
    title: "The Worst Vampire",
    artist: "Old Nick",
    src: "/songs/The-Worst-Vampire.mp3",
    cover: "/covers/The-Worst-Vampire.png",
  },
  {
    id: 15,
    title: "I Don't Wanna Be Me",
    artist: "Type O Negative",
    src: "/songs/I-Dont-Wanna-Be-Me.mp3",
    cover: "/covers/I-Dont-Wanna-Be-Me.png",
  },
  {
    id: 16,
    title: "Du haust",
    artist: "Rammstein",
    src: "/songs/Du-hast.mp3",
    cover: "/covers/Du-hast.png",
  },
  {
    id: 17,
    title: "Gathering of Herbs",
    artist: "Burzum",
    src: "/songs/Gathering-of-Herbs.mp3",
    cover: "/covers/Gathering-of-Herbs.png",
  },
  {
    id: 18,
    title: "Gimme Chocolate!!",
    artist: "BABYMETAL",
    src: "/songs/Gimme-Chocolate.mp3",
    cover: "/covers/Gimme-Chocolate.png",
  },
  {
    id: 19,
    title: "Retreating Into A Dying Mind",
    artist: "miserable teens club",
    src: "/songs/Retreating-Into-A-Dying-Mind.mp3",
    cover: "/covers/Retreating-Into-A-Dying-Mind.png",
  },
  {
    id: 20,
    title: "Come With Me To Hell",
    artist: "Sematary",
    src: "/songs/Come-With-Me-To-Hell.mp3",
    cover: "/covers/Come-With-Me-To-Hell.png",
  },
  {
    id: 21,
    title: "Damien",
    artist: "Ghost Mountain, Sematary",
    src: "/songs/Damien.mp3",
    cover: "/covers/Damien.png",
  },
  {
    id: 22,
    title: "A Fine Day to Die",
    artist: "Bathory",
    src: "/songs/A-Fine-Day-to-Die.mp3",
    cover: "/covers/A-Fine-Day-to-Die.png",
  },
  {
    id: 23,
    title: "You Only Live Once",
    artist: "Suicide Silence",
    src: "/songs/You-Only-Live-Once.mp3",
    cover: "/covers/You-Only-Live-Once.png",
  },
  {
    id: 24,
    title: "Faint",
    artist: "Likin Park",
    src: "/songs/Faint.mp3",
    cover: "/covers/Faint.png",
  },
  {
    id: 25,
    title: "Quintessence",
    artist: "Darkthrone",
    src: "/songs/Quintessence.mp3",
    cover: "/covers/Quintessence.png",
  },
  {
    id: 26,
    title: "The Saw Is the Law",
    artist: "Whitechapel",
    src: "/songs/The-Saw-Is-the-Law.mp3",
    cover: "/covers/The-Saw-Is-the-Law.png",
  },
  {
    id: 27,
    title: "Bleed",
    artist: "Meshuggah",
    src: "/songs/Bleed.mp3",
    cover: "/covers/Bleed.png",
  },
  {
    id: 28,
    title: "Eaten",
    artist: "Bloodbath",
    src: "/songs/Eaten.mp3",
    cover: "/covers/Eaten.png",
  },
  {
    id: 29,
    title: "Stuck",
    artist: "Limp Bizkit",
    src: "/songs/Stuck.mp3",
    cover: "/covers/Stuck.png",
  },
  {
    id: 30,
    title: "Stuck",
    artist: "Limp Bizkit",
    src: "/songs/Stuck.mp3",
    cover: "/covers/Stuck.png",
  },
  {
    id: 31,
    title: "Counterfeit",
    artist: "Limp Bizkit",
    src: "/songs/Counterfeit.mp3",
    cover: "/covers/Counterfeit.png",
  },
  {
    id: 32,
    title: "Stuck",
    artist: "Limp Bizkit",
    src: "/songs/Stuck.mp3",
    cover: "/covers/Stuck.png",
  },
  {
    id: 33,
    title: "Little Bird",
    artist: "Shoe",
    src: "/songs/Little-Bird.mp3",
    cover: "/covers/Little-Bird.png",
  },
  {
    id: 34,
    title: "Angry Inch",
    artist: "Type O Negative",
    src: "/songs/Angry-Inch.mp3",
    cover: "/covers/Angry-Inch.png",
  },
  {
    id: 35,
    title: "Trouble Sleeping",
    artist: "Blade and Bath",
    src: "/songs/Trouble-Sleeping.mp3",
    cover: "/covers/Trouble-Sleeping.png",
  },
  {
    id: 36,
    title: "Toxicity",
    artist: "System Of A Down",
    src: "/songs/Toxicity.mp3",
    cover: "/covers/Toxicity.png",
  },
  {
    id: 37,
    title: "ATWA",
    artist: "System Of A Down",
    src: "/songs/ATWA.mp3",
    cover: "/covers/ATWA.png",
  },
  {
    id: 38,
    title: "Blind",
    artist: "Korn",
    src: "/songs/Blind.mp3",
    cover: "/covers/Blind.png",
  },
  {
    id: 39,
    title: "Leach",
    artist: "Superheaven",
    src: "/songs/Leach.mp3",
    cover: "/covers/Leach.png",
  },
  {
    id: 40,
    title: "Rational-Gaze",
    artist: "Meshuggah",
    src: "/songs/Rational-Gaze.mp3",
    cover: "/covers/Rational-Gaze.png",
  },
  {
    id: 41,
    title: "Re-Arranged",
    artist: "Limp Bizkit",
    src: "/songs/Re-Arranged.mp3",
    cover: "/covers/Re-Arranged.png",
  },
  {
    id: 42,
    title: "Luctus Mane",
    artist: "Turnabout",
    src: "/songs/Luctus-Mane.mp3",
    cover: "/covers/Luctus-Mane.png",
  },
  {
    id: 43,
    title: "Leave Your Things Behind",
    artist: "Turnabout",
    src: "/songs/Leave-Your-Things-Behind.mp3",
    cover: "/covers/Leave-Your-Things-Behind.png",
  },
  {
    id: 44,
    title: "Join Me In Death",
    artist: "HIM",
    src: "/songs/Join-Me-In-Death.mp3",
    cover: "/covers/Join-Me-In-Death.png",
  },
  {
    id: 45,
    title: "Going Quietly",
    artist: "Ezekiel",
    src: "/songs/going-quietly.mp3",
    cover: "/covers/going-quietly.png",
  },
  {
    id: 46,
    title: "U Weren't Here I Really Miss You",
    artist: "Cult Member, Mia Martina",
    src: "/songs/U-Werent-Here-I-Really-Miss-You.mp3",
    cover: "/covers/U-Werent-Here-I-Really-Miss-You.png",
  },
  {
    id: 47,
    title: "Dark Beach",
    artist: "Pastel Ghost",
    src: "/songs/Dark-Beach.mp3",
    cover: "/covers/Dark-Beach.png",
  },
  {
    id: 48,
    title: "Hero",
    artist: "Skyper",
    src: "/songs/Hero.mp3",
    cover: "/covers/Hero.png",
  },
  {
    id: 49,
    title: "Unslept",
    artist: "Miraidempa",
    src: "/songs/Unslept.mp3",
    cover: "/covers/Unslept.png",
  },
  {
    id: 50,
    title: "Anesthesia",
    artist: "Type O Negative",
    src: "/songs/Anesthesia.mp3",
    cover: "/covers/Anesthesia.png",
  },
  {
    id: 51,
    title: "Hero",
    artist: "Skyper",
    src: "/songs/Hero.mp3",
    cover: "/covers/Hero.png",
  },
];

function formatTime(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function LibraryScreen() {
  const [search, setSearch] = useState("");

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="app">
      <section className="libraryCard">
        <header className="topbar">
          <div className="topbar__title">
            <div className="logoDot"></div>
            <div>
              <div className="title">Your Library</div>
              <div className="subtitle">{filteredSongs.length} songs</div>
            </div>
          </div>

          <div className="searchWrap">
            <input
              className="search"
              type="text"
              placeholder="Search songs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        <section className="listWrap">
          <div className="songList">
            {filteredSongs.map((song) => (
              <Link key={song.id} to={`/player/${song.id}`} className="songItemLink">
                <div className="songItem">
                  <div className="songLeft">
                    <div className="songName">{song.title}</div>
                    <div className="songBy">{song.artist}</div>
                  </div>
                  <div className="songBadge">PLAY</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

function PlayerScreen() {
  const navigate = useNavigate();
  const { id } = useParams();

  const startingIndex = songs.findIndex((song) => song.id === Number(id));
  const [currentIndex, setCurrentIndex] = useState(startingIndex >= 0 ? startingIndex : 0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(() => {
    const savedVolume = localStorage.getItem("react-player-volume");
    return savedVolume ? Number(savedVolume) : 1;
  });
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [pulse, setPulse] = useState(0);

  const audioRef = useRef(null);
  const pulseRef = useRef(null);

  const song = songs[currentIndex];

  useEffect(() => {
    if (startingIndex >= 0) {
      setCurrentIndex(startingIndex);
    }
  }, [startingIndex]);

  useEffect(() => {
    localStorage.setItem("react-player-volume", volume);
  }, [volume]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.load();
    setCurrentTime(0);

    if (isPlaying) {
      audioRef.current.play().catch((err) => console.log("Play failed:", err));
    }
  }, [currentIndex, isPlaying]);

  useEffect(() => {
    const loop = () => {
      if (audioRef.current && !audioRef.current.paused) {
        const t = audioRef.current.currentTime || 0;
        const v = audioRef.current.volume || 1;
        const wobble = Math.abs(Math.sin(t * 3.2)) * 0.65;
        const base = 0.15 + wobble;
        setPulse(clamp(base * (0.35 + v), 0, 1));
      } else {
        setPulse(0);
      }

      pulseRef.current = requestAnimationFrame(loop);
    };

    pulseRef.current = requestAnimationFrame(loop);

    return () => {
      if (pulseRef.current) cancelAnimationFrame(pulseRef.current);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      audioRef.current.play().catch((err) => console.log("Play failed:", err));
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const nextSong = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentIndex(nextIndex);
    navigate(`/player/${songs[nextIndex].id}`);
    setIsPlaying(true);
  };

  const prevSong = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    navigate(`/player/${songs[prevIndex].id}`);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;
    setDuration(audioRef.current.duration || 0);
  };

  const handleSeek = (e) => {
    if (!audioRef.current || !duration) return;

    const newTime = (Number(e.target.value) / 100) * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    setVolume(Number(e.target.value));
  };

  return (
    <main className="app">
      <section className="playerCard">
        <header className="playerTop">
          <button className="btn btn--ghost" type="button" onClick={() => navigate("/")}>
            ← Library
          </button>

          <div className="nowPlaying">
            <span className="npDot"></span>
            <span>Now Playing</span>
          </div>
        </header>

        <div
          className={`coverWrap ${isPlaying ? "is-playing" : ""}`}
          style={{ "--pulse": pulse }}
          onClick={togglePlay}
        >
          <img src={song.cover} alt={song.title} className="cover" />
          <div className="shine"></div>

          <div className={`eq ${isPlaying ? "eq--on" : ""}`} aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="tapHint">Tap to Play/Pause</div>
        </div>

        <div className="meta">
          <h2 className="songTitle">{song.title}</h2>
          <p className="songArtist">{song.artist}</p>
        </div>

        <div className="controls">
          <div className="row">
            <span className="label">Progress</span>
            <span className="time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <input
            type="range"
            className="slider"
            min="0"
            max="100"
            value={duration ? (currentTime / duration) * 100 : 0}
            onChange={handleSeek}
          />

          <div className="row">
            <span className="label">Volume</span>
            <span className="time">{Math.round(volume * 100)}%</span>
          </div>

          <input
            type="range"
            className="slider"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
          />

          <div className="actionRow">
            <button className="btn btn--ghost" type="button" onClick={prevSong}>
              ⟵ Prev
            </button>

            <button className="btn btn--primary" type="button" onClick={togglePlay}>
              {isPlaying ? "Pause" : "Play"}
            </button>

            <button className="btn btn--ghost" type="button" onClick={nextSong}>
              Next ⟶
            </button>
          </div>
        </div>

        <audio
          ref={audioRef}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={nextSong}
        >
          <source src={song.src} type="audio/mpeg" />
        </audio>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LibraryScreen />} />
        <Route path="/player/:id" element={<PlayerScreen />} />
      </Routes>
    </BrowserRouter>
  );
}