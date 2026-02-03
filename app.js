const channels = [
  {
    name: "Amul Butter Classics",
    category: "Ads",
    era: "1980s-1990s",
    blurb: "Utterly butterly jingles and witty hoardings.",
    videos: ["UMaUYCifwfw", "Rr_EBO1SlqY"],
  },
  {
    name: "Nirma Super Wash",
    category: "Ads",
    era: "1990s",
    blurb: "The detergent ad era with catchy hooks.",
    videos: ["Rr_EBO1SlqY", "UMaUYCifwfw"],
  },
  {
    name: "Thums Up Thunder",
    category: "Ads",
    era: "1990s",
    blurb: "High energy spots and iconic taglines.",
    videos: ["UMaUYCifwfw", "Rr_EBO1SlqY"],
  },
  {
    name: "Bajaj Chetak Time",
    category: "Ads",
    era: "1980s",
    blurb: "The scooter that defined a generation.",
    videos: ["Rr_EBO1SlqY", "UMaUYCifwfw"],
  },
  {
    name: "Zee Cinema Retro",
    category: "Movies",
    era: "1990s",
    blurb: "Bollywood masala nights and marquee hits.",
    videos: ["TEEecPHbxMs", "Ck-fARZHjR8", "wivmbRJcwIg"],
  },
  {
    name: "Star Gold Classics",
    category: "Movies",
    era: "2000s",
    blurb: "Weekend double features with big stars.",
    videos: ["Ck-fARZHjR8", "wivmbRJcwIg", "TEEecPHbxMs"],
  },
  {
    name: "Sony Max Desi",
    category: "Movies",
    era: "2000s",
    blurb: "Blockbuster marathons and festive premieres.",
    videos: ["wivmbRJcwIg", "TEEecPHbxMs", "Ck-fARZHjR8"],
  },
  {
    name: "Doordarshan Gold",
    category: "Entertainment",
    era: "1980s",
    blurb: "Iconic serials and Sunday films on DD.",
    videos: ["3OgLQsVIsTA", "w8mINrNqSqw", "0xZbIRNRNNo", "hWfrw94MP7Q"],
  },
  {
    name: "DD National Prime",
    category: "Entertainment",
    era: "1990s",
    blurb: "Family drama nights and classic variety shows.",
    videos: ["w8mINrNqSqw", "0xZbIRNRNNo", "hWfrw94MP7Q", "3OgLQsVIsTA"],
  },
  {
    name: "B4U Music Retro",
    category: "Songs",
    era: "2000s",
    blurb: "Non-stop Bollywood chartbusters.",
    videos: ["Xi6BjmipH58", "BE8_rNJOQ-0"],
  },
  {
    name: "9XM Top 9",
    category: "Songs",
    era: "2010s",
    blurb: "Playful countdowns with animated mascots.",
    videos: ["BE8_rNJOQ-0", "Xi6BjmipH58"],
  },
  {
    name: "MTV India Classics",
    category: "Songs",
    era: "1990s",
    blurb: "Indipop, VJs, and late-night requests.",
    videos: ["Xi6BjmipH58", "BE8_rNJOQ-0"],
  },
  {
    name: "Aaj Tak Headlines",
    category: "News",
    era: "2000s",
    blurb: "Breaking news and primetime debates.",
    videos: ["TrJXXTgVf6k", "qUV71PL--Zc"],
  },
  {
    name: "NDTV India Night",
    category: "News",
    era: "2000s",
    blurb: "In-depth stories and field reporting.",
    videos: ["qUV71PL--Zc", "TrJXXTgVf6k"],
  },
  {
    name: "DD News Bulletin",
    category: "News",
    era: "1990s",
    blurb: "Classic headlines with state-run gravitas.",
    videos: ["TrJXXTgVf6k", "qUV71PL--Zc"],
  },
  {
    name: "Pogo Playtime",
    category: "Kids",
    era: "2000s",
    blurb: "After-school cartoons and comedy.",
    videos: ["sx_Jhqz63s4", "k7ijzV2FjUk"],
  },
  {
    name: "Cartoon Network India",
    category: "Kids",
    era: "2000s",
    blurb: "Toonami nights and action afternoons.",
    videos: ["k7ijzV2FjUk", "sx_Jhqz63s4"],
  },
];

const elements = {
  screen: document.getElementById("screen"),
  screenContent: document.getElementById("screenContent"),
  screenVideo: document.getElementById("screenVideo"),
  screenPlayer: document.getElementById("screenPlayer"),
  screenLogo: document.getElementById("screenLogo"),
  screenTitle: document.getElementById("screenTitle"),
  screenMeta: document.getElementById("screenMeta"),
  static: document.getElementById("static"),
  powerBtn: document.getElementById("powerBtn"),
  menuBtn: document.getElementById("menuBtn"),
  chUp: document.getElementById("chUp"),
  chDown: document.getElementById("chDown"),
  volUp: document.getElementById("volUp"),
  volDown: document.getElementById("volDown"),
  volumeFill: document.getElementById("volumeFill"),
  channelStatus: document.getElementById("channelStatus"),
  headerFilters: document.getElementById("headerFilters"),
  randomBtn: document.getElementById("randomBtn"),
  muteBtn: document.getElementById("muteBtn"),
  toggleGuide: document.getElementById("toggleGuide"),
  guide: document.getElementById("guide"),
  closeGuide: document.getElementById("closeGuide"),
  filters: document.getElementById("filters"),
  selectAll: document.getElementById("selectAll"),
  selectNone: document.getElementById("selectNone"),
  channelGrid: document.getElementById("channelGrid"),
};

const categories = Array.from(new Set(channels.map((c) => c.category)));
const selectedCategories = new Set(categories);
let powerOn = false;
let channelIndex = 0;
let volume = 60;
let muted = false;
let player = null;
let playerReady = false;
let pendingVideoId = null;
let errorStreak = 0;
const channelVideoIndex = new Map();

const updateVolume = () => {
  const displayVolume = muted ? 0 : volume;
  elements.volumeFill.style.width = `${displayVolume}%`;
  elements.channelStatus.textContent = `Channel ${String(channelIndex + 1).padStart(
    2,
    "0"
  )} · ${currentChannel().category}`;
  if (playerReady && player) {
    if (muted) {
      player.mute();
    } else {
      player.unMute();
      player.setVolume(volume);
    }
  }
};

const currentChannel = () => {
  const filtered = channels.filter((c) => selectedCategories.has(c.category));
  if (filtered.length === 0) {
    return channels[0];
  }
  return filtered[channelIndex % filtered.length];
};

const updateScreen = () => {
  if (!powerOn) {
    elements.screenLogo.textContent = "MY RETRO TV";
    elements.screenTitle.textContent = "Power Off";
    elements.screenMeta.textContent = "Press Power to begin";
    elements.static.style.opacity = 0;
    elements.screenContent.style.display = "flex";
    elements.screenContent.style.opacity = 0.6;
    elements.screenVideo.style.opacity = 0;
    if (playerReady && player) {
      player.stopVideo();
    }
    errorStreak = 0;
    return;
  }

  const channel = currentChannel();
  elements.screenLogo.textContent = channel.category.toUpperCase();
  elements.screenTitle.textContent = channel.name;
  elements.screenMeta.textContent = `${channel.era} · ${channel.blurb}`;
  // Briefly boost static during channel switch so the previous frame doesn't linger.
  elements.static.style.opacity = 0.55;
  elements.screenContent.style.display = "none";
  elements.screenContent.style.opacity = 0;
  elements.screenVideo.style.opacity = 1;
  loadVideoForChannel(channel);
  setTimeout(() => {
    if (powerOn) {
      elements.static.style.opacity = 0.25;
    }
  }, 700);
  updateNowPlaying();
  updateVolume();
};

const updateNowPlaying = () => {};

const applyCategoryChange = (category, checked) => {
  if (checked) {
    selectedCategories.add(category);
  } else {
    selectedCategories.delete(category);
  }
  channelIndex = 0;
  updateFilters();
  updateChannelGrid();
  updateScreen();
};

const updateFilters = () => {
  elements.filters.innerHTML = "";
  elements.headerFilters.innerHTML = "";
  categories.forEach((category) => {
    const label = document.createElement("label");
    label.className = "filter";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = selectedCategories.has(category);
    input.addEventListener("change", () => {
      applyCategoryChange(category, input.checked);
    });
    label.appendChild(input);
    label.appendChild(document.createTextNode(category));
    elements.filters.appendChild(label);

    const headerLabel = document.createElement("label");
    const headerInput = document.createElement("input");
    headerInput.type = "checkbox";
    headerInput.checked = selectedCategories.has(category);
    headerInput.addEventListener("change", () => {
      applyCategoryChange(category, headerInput.checked);
    });
    headerLabel.appendChild(headerInput);
    headerLabel.appendChild(document.createTextNode(category));
    elements.headerFilters.appendChild(headerLabel);
  });
};

const updateChannelGrid = () => {
  elements.channelGrid.innerHTML = "";
  channels.forEach((channel, index) => {
    if (!selectedCategories.has(channel.category)) {
      return;
    }
    const card = document.createElement("div");
    card.className = "channel-card";
    card.innerHTML = `
      <strong>${String(index + 1).padStart(2, "0")} · ${channel.name}</strong>
      <span>${channel.category} · ${channel.era}</span>
      <span>${channel.blurb}</span>
    `;
    elements.channelGrid.appendChild(card);
  });
};

const toggleGuide = (show) => {
  if (show) {
    elements.guide.classList.add("active");
  } else {
    elements.guide.classList.remove("active");
  }
};

const cycleChannel = (direction) => {
  const filtered = channels.filter((c) => selectedCategories.has(c.category));
  if (filtered.length === 0) {
    return;
  }
  channelIndex = (channelIndex + direction + filtered.length) % filtered.length;
  updateScreen();
};

const setPower = (on) => {
  powerOn = on;
  if (powerOn) {
    channelIndex = 0;
  }
  updateScreen();
};

const randomChannel = () => {
  const filtered = channels.filter((c) => selectedCategories.has(c.category));
  if (filtered.length === 0) {
    return;
  }
  channelIndex = Math.floor(Math.random() * filtered.length);
  updateScreen();
};

const toggleMute = () => {
  muted = !muted;
  elements.muteBtn.textContent = muted ? "Unmute" : "Mute";
  updateVolume();
};

const adjustVolume = (delta) => {
  volume = Math.max(0, Math.min(100, volume + delta));
  muted = false;
  elements.muteBtn.textContent = "Mute";
  updateVolume();
};

const resolveVideoId = (channel) => {
  const videos = channel.videos || [];
  if (videos.length === 0) {
    return null;
  }
  const index = channelVideoIndex.get(channel.name) ?? 0;
  return videos[index % videos.length];
};

const loadVideo = (videoId) => {
  if (!videoId) {
    return;
  }
  if (!playerReady || !player) {
    pendingVideoId = videoId;
    return;
  }
  player.loadVideoById({
    videoId,
    startSeconds: 0,
  });
  if (muted) {
    player.mute();
  } else {
    player.unMute();
    player.setVolume(volume);
  }
};

const loadVideoForChannel = (channel) => {
  if (!channelVideoIndex.has(channel.name)) {
    channelVideoIndex.set(channel.name, 0);
  }
  const videoId = resolveVideoId(channel);
  loadVideo(videoId);
};

const tryNextVideoInChannel = (channel) => {
  const videos = channel.videos || [];
  if (videos.length <= 1) {
    return false;
  }
  const current = channelVideoIndex.get(channel.name) ?? 0;
  const nextIndex = (current + 1) % videos.length;
  if (nextIndex === current) {
    return false;
  }
  channelVideoIndex.set(channel.name, nextIndex);
  loadVideo(videos[nextIndex]);
  return true;
};

window.onYouTubeIframeAPIReady = () => {
  player = new YT.Player(elements.screenPlayer, {
    width: "100%",
    height: "100%",
    videoId: pendingVideoId || resolveVideoId(channels[0]),
    host: "https://www.youtube-nocookie.com",
    playerVars: {
      autoplay: 1,
      controls: 1,
      modestbranding: 1,
      rel: 0,
      playsinline: 1,
      mute: 1,
      origin: window.location.origin,
    },
    events: {
      onReady: () => {
        playerReady = true;
        if (pendingVideoId) {
          loadVideo(pendingVideoId);
          pendingVideoId = null;
        } else {
          updateVolume();
        }
      },
      onStateChange: (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
          errorStreak = 0;
          elements.static.style.opacity = 0.25;
        }
      },
      onError: () => {
        if (!powerOn) {
          return;
        }
        errorStreak += 1;
        const channel = currentChannel();
        elements.channelStatus.textContent = `Embed blocked · ${channel.category} (skipping...)`;
        if (tryNextVideoInChannel(channel)) {
          return;
        }
        if (errorStreak >= channels.length) {
          elements.channelStatus.textContent =
            "No embeddable videos available. Try different YouTube links.";
          return;
        }
        setTimeout(() => {
          cycleChannel(1);
        }, 900);
      },
    },
  });
};

const setupActions = () => {
  elements.powerBtn.addEventListener("click", () => setPower(!powerOn));
  elements.menuBtn.addEventListener("click", () => toggleGuide(true));
  elements.chUp.addEventListener("click", () => cycleChannel(1));
  elements.chDown.addEventListener("click", () => cycleChannel(-1));
  elements.volUp.addEventListener("click", () => adjustVolume(10));
  elements.volDown.addEventListener("click", () => adjustVolume(-10));
  elements.randomBtn.addEventListener("click", randomChannel);
  elements.muteBtn.addEventListener("click", toggleMute);
  elements.toggleGuide.addEventListener("click", () => toggleGuide(true));
  elements.closeGuide.addEventListener("click", () => toggleGuide(false));

  elements.selectAll.addEventListener("click", () => {
    categories.forEach((category) => selectedCategories.add(category));
    updateFilters();
    updateChannelGrid();
    updateScreen();
  });

  elements.selectNone.addEventListener("click", () => {
    selectedCategories.clear();
    updateFilters();
    updateChannelGrid();
    updateScreen();
  });

  elements.guide.addEventListener("click", (event) => {
    if (event.target === elements.guide) {
      toggleGuide(false);
    }
  });
};

const init = () => {
  updateFilters();
  updateChannelGrid();
  updateNowPlaying();
  updateVolume();
  setupActions();
  updateScreen();
};

init();
