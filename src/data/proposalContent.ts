export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  imageAlt: string;
  personalNote?: string;
}

export interface LoveNoteItem {
  id: string;
  number: string;
  title: string;
  message: string;
  botanicalAccent: "rose" | "olive" | "petal" | "stem";
}

export interface FutureDreamItem {
  id: string;
  roman: string;
  title: string;
  promise: string;
}

export const proposalContent = {
  couple: {
    recipient: "Zoya",
    creator: "Wajahat",
    title: "A World Made for Zoya — By Wajahat",
    subtitle: "A Cinematic Romantic Experience",
  },

  music: {
    trackTitle: "Soft Romantic Orchestra",
    artist: "For Zoya",
    /**
     * Optional: Place an MP3 file at public/audio/romantic-piano.mp3 and set
     * audioUrl: "/audio/romantic-piano.mp3". When left empty or unavailable,
     * the player gracefully uses a gentle built-in ambient piano synthesizer.
     */
    audioUrl: "",
    defaultVolume: 0.65,
  },

  intro: {
    eyebrow: "A LITTLE WORLD CREATED WITH LOVE",
    heading: "Especially for Zoya",
    subheading: "With all my love, Wajahat.",
    ctaLabel: "ENTER MY LITTLE WORLD",
  },

  welcome: {
    salutation: "Hey, Zoya...",
    paragraphs: [
      "I wanted to give you something different.",
      "Something made especially for you.",
      "Something that could hold at least a little of what my heart feels.",
    ],
    signature: "— Wajahat",
    floralImage: "/images/welcome-bouquet.png",
    floralAlt: "An asymmetrical arrangement of deep burgundy and dusty pink garden roses",
  },

  story: {
    eyebrow: "CHAPTERS IN BLOOM",
    heading: "Our Story",
    memories: [
      {
        id: "memory-01",
        title: "When I Met You for the First Time",
        date: "5 Dec 2026",
        description:
          "The moment I saw you for the first time, the noise around me faded into quiet. I didn't know yet how deeply you would change my life—only that my heart had suddenly found its favorite place to stay.",
        image: "/images/memory-1.jpg",
        imageAlt: "Intimate twilight table for two with a single deep-red rose and candlelight",
        personalNote:
          "I still remember the exact feeling of seeing you for the first time—and silently hoping it wouldn't be the last.",
      },
      {
        id: "memory-02",
        title: "When I Texted You",
        date: "6 Dec 2026",
        description:
          "Just one message, sent with a quiet hope and a racing heart. Waiting for your reply felt like holding my breath, and watching your name light up my screen made the entire evening feel brighter.",
        image: "/images/memory-2.jpg",
        imageAlt: "Evening still life with a glowing phone screen, porcelain teacup, and blush rose",
        personalNote:
          "Every message from you since that night has been the part of my day I look forward to most.",
      },
      {
        id: "memory-03",
        title: "When We Had Our First Call",
        date: "9 Dec 2026",
        description:
          "Hearing your voice for the first time felt effortless and familiar, as if my soul had already been waiting to know you. Minutes turned into hours, and I realized I never wanted to hang up.",
        image: "/images/memory-3.jpg",
        imageAlt: "Evening terrace overlooking warm golden lights with crimson roses and candlelight",
        personalNote:
          "That night, your voice became my favorite sound in the world.",
      },
    ] as MemoryItem[],
  },

  loveNotes: {
    eyebrow: "SIX QUIET TRUTHS",
    heading: "The Little Things I Love About You",
    subheading: "Open each note gently. Every word here belongs to you.",
    notes: [
      {
        id: "note-1",
        number: "01",
        title: "The Peace in Your Presence",
        message:
          "Even on my heaviest days, a single moment with you makes everything feel lighter. You have a rare way of turning silence into comfort and worry into calm.",
        botanicalAccent: "rose",
      },
      {
        id: "note-2",
        number: "02",
        title: "The Way Your Eyes Smile First",
        message:
          "Before you even laugh out loud, there is a soft spark in your eyes that gives you away. Seeing that look—knowing I helped put it there—is my favorite feeling in the world.",
        botanicalAccent: "olive",
      },
      {
        id: "note-3",
        number: "03",
        title: "Your Gentle, Thoughtful Heart",
        message:
          "I love how deeply you care, how softly you notice what others miss, and how naturally you make everyone around you feel valued—without ever asking for anything in return.",
        botanicalAccent: "petal",
      },
      {
        id: "note-4",
        number: "04",
        title: "How You Turn Moments Into Memories",
        message:
          "A brief call, a late message, or a quiet evening becomes unforgettable simply because you are in it. With you, even the smallest moments feel worth keeping forever.",
        botanicalAccent: "stem",
      },
      {
        id: "note-5",
        number: "05",
        title: "Your Grace & Quiet Strength",
        message:
          "You carry yourself with such dignity and warmth. Being trusted with your softest thoughts and your realest feelings is the greatest honor you could ever give me.",
        botanicalAccent: "rose",
      },
      {
        id: "note-6",
        number: "06",
        title: "You Feel Like Forever",
        message:
          "Before you, forever sounded like just a word. With you, Zoya, forever feels like a promise I want to keep with every breath and every prayer I have.",
        botanicalAccent: "olive",
      },
    ] as LoveNoteItem[],
  },

  letter: {
    heading: "A Letter From Wajahat",
    prompt: "Break the wax seal to read",
    salutation: "To My Dearest Zoya,",
    paragraphs: [
      "From the very first day I met you on the 5th of December, to that first message the next evening, and the first time I heard your voice on the 9th—every step toward you has felt like my heart finally finding its way home.",
      "I built this little world because ordinary words were never going to be enough to tell you what you mean to me. You have brought a warmth, a peace, and a quiet joy into my life that I never knew existed before you.",
      "I don't just admire who you are today, Zoya—I want to stand beside you through every tomorrow. I want to be the person who protects your smile, listens to your heart, holds your hand through every storm, and celebrates every blessing Allah writes for us.",
      "So today, with all my heart and every sincere intention I hold, I am asking you to walk this life with me—not just for a season, but for all of our days.",
    ],
    closing: "With all my love,",
    signature: "Wajahat ♡",
    roseImage: "/images/letter-rose.png",
    roseAlt: "A single freshly cut velvety deep-red garden rose",
  },

  future: {
    heading: "Our Future",
    gardenImage: "/images/future-garden.jpg",
    gardenAlt: "Dreamy romantic rose garden bathed in warm champagne-gold sunset light",
    dreams: [
      {
        id: "dream-1",
        roman: "I",
        title: "Slow Mornings & Shared Quiet",
        promise:
          "Mornings without rush, warm sunlight across the table, and never taking even the quietest day with you for granted.",
      },
      {
        id: "dream-2",
        roman: "II",
        title: "A Home Built on Tenderness",
        promise:
          "A sanctuary filled with patience, gentle laughter, honest prayers, and fresh roses brought home just to see you smile.",
      },
      {
        id: "dream-3",
        roman: "III",
        title: "Every Season, Side by Side",
        promise:
          "Through every milestone and every ordinary evening, standing beside you as your partner, your peace, and your safest place.",
      },
    ] as FutureDreamItem[],
  },

  proposal: {
    eyebrow: "THE HEART OF THIS WORLD",
    leadIn: "Zoya...",
    statement:
      "If I could create a thousand beautiful things, I would still choose to create a life with you.",
    personalLine:
      "Every little detail of this experience was made by me, Wajahat, just for you.",
    question: "Will you continue this beautiful journey with me?",
    yesButton: "YES, ALWAYS",
    celebrationHeading: "Forever has a beautiful name.\nAnd for me, it's Zoya.",
    celebrationSubtext:
      "Thank you for being my heart, my peace, and my favorite forever.",
    celebrationSignature: "Always yours,",
    celebrationName: "Wajahat ♡",
  },
};
