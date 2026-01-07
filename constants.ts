
import { SiteContent } from "./types";

export const COLORS = {
  cream: "#f7f4e9",
  green: "#1e3932", // Deep Starbucks Green
  brown: "#8c6b5d",
  beige: "#e6dec8",
  darkBrown: "#4a403a",
  gold: "#d4af37"
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    title: "Stories in the Third Place",
    subtitle: "A Starbucks Storytelling Portfolio by Jiayang Wang",
    intro: "Starbucks has always tried to be more than a place that sells coffee. It calls itself a “third place” — a space between home and work where strangers share tables, names are written on cups, and small rituals slowly turn into meaning."
  },
  about: {
    storyteller: {
      title: "Why Starbucks, Why Stories",
      text: "For decades, Starbucks has told stories to position itself as more than a coffee chain. Campaigns like “Meet Me at Starbucks” followed real people to show cafés as stages for connection. Later, “What’s Your Name” invited trans customers to share the moment of hearing their chosen name called. Across successes and missteps, one idea stays the same: the real story is never just the logo on the cup, but the people who meet across it."
    },
    mission: {
      title: "From Coffee to Connection",
      text: "Starbucks states its mission as “to inspire and nurture the human spirit — one person, one cup, and one neighborhood at a time.” This mission creates the “third place.” Digital touchpoints like the Starbucks App have become part of that experience, making it an ideal setting for stories that move across channels while staying rooted in everyday life."
    },
    portfolio: {
      title: "What This Portfolio Does",
      text: "This portfolio builds on the idea of the third place through the eyes of baristas, customers, and one narrator. I explore how small moments—a name on a cup, a familiar song, a quiet apology—carry heavy emotions. The goal is not to make Starbucks feel heroic, but to show how its promise of being a “third place” can feel real—or fragile."
    }
  },
  storyOne: {
    theme: 'warm',
    title: "The Wrong Name",
    subtitle: "A name can hold more than identity. It can carry memory, grief, and love.",
    intro: {
      text: "I used to think writing names on cups was just part of the job—a small gesture in the rhythm of the morning rush. But that day, I realized a name could hold more than identity. It could carry memory, grief, and love.",
      microcopy: "It was my third week working at a Starbucks tucked on the corner of Liberty Avenue in downtown Pittsburgh."
    },
    scenes: [
      {
        id: "scene-1",
        title: "The Name That Changed Everything",
        text: [
          "I used to think writing names on cups was just part of the job—a small gesture in the rhythm of the morning rush. But that day, I realized a name could hold more than identity. It could carry memory, grief, and love.",
          "It was my third week working at a Starbucks tucked on the corner of Liberty Avenue in downtown Pittsburgh. Outside, the winter wind cut through the narrow streets, scattering leaves along the wet brick pavement. Inside, warmth pulsed through the air—the hiss of the espresso machine, the scrape of chairs against the floor, Norah Jones playing softly from an old speaker near the counter.",
          "I’d moved here a month ago, hoping for a quiet place to start over. This café, with its worn leather chairs and familiar hum, felt safe—a small island between home and the noise of the city.",
          "That morning, he walked in. A tall man in a gray wool coat, moving with the slow certainty of someone who has nowhere left to rush.",
          "“Name for the order?” I asked.",
          "“Anna,” he said.",
          "I wrote it quickly without looking up, eager to keep the line moving. Minutes later, when I called out his drink, he reached for the cup—and froze.",
          "His expression changed in an instant. The calm drained from his face, replaced by something tight and unreadable. His fingers brushed over the cup, pausing on the ink.",
          "“This says… Anne?” he asked quietly.",
          "“Oh—did I spell it wrong? I’m so sorry—”",
          "He looked at the letters again, his voice barely above a whisper. “That’s not her name.” Then he set the cup down and walked out. The bell above the door chimed once, soft and final.",
          "For the rest of the morning, I couldn’t shake the image of his face—the way his hand trembled slightly, as though I’d erased something sacred."
        ],
        visual: "Visual: A close-up of a Starbucks cup with the name 'Anne' written on it. A man's hand hesitating over the lid. Through the window, a gray, cold Pittsburgh street.",
        image: "https://lh3.googleusercontent.com/d/1XMKMjFmWYTVZ2D6kmL3wmx9X9YrDrMTz"
      },
      {
        id: "scene-2",
        title: "The Story Behind a Name",
        text: [
          "Later, my manager told me he was a regular.",
          "“Mr. Thompson,” she said. “Retired high school teacher. Comes here every morning. Always alone.”",
          "Days passed. His usual table by the window stayed empty, sunlight falling across the wood in long, quiet stripes. Every time I wrote another name, I slowed down. I didn’t want to make another mistake—not because of the job, but because of that look in his eyes.",
          "Then, one gray morning, he returned.",
          "“Good morning,” I said, trying to sound calm. “The usual?”",
          "He hesitated, then nodded. “Yes. Write it as Anna.”",
          "I wrote each letter slowly this time—A, N, N, A—steady and deliberate. When I handed him the cup, he studied it for a long moment and nodded. “Thank you.”"
        ],
        visual: "Visual: A barista's hand writing 'Anna' very carefully and slowly on a cup with a black marker. Warm interior lighting contrasts with the gray morning outside.",
        image: "https://lh3.googleusercontent.com/d/1tyLb3Syb7Nj8-6vEcwdFZ73lMKOE8OIS"
      },
      {
        id: "scene-3",
        title: "Rituals of Grief and Love",
        text: [
          "After that, he came back almost every day. We started talking—first about the weather, then about books. He often carried a worn paperback of Steinbeck or Fitzgerald, pages folded, lines underlined in pencil.",
          "“She loved this one,” he said once, tapping the page. “Anna taught music for thirty years. She said stories were just songs without melody.”",
          "He smiled faintly, though his eyes didn’t.",
          "“She always said life was bitter enough. Coffee didn’t have to be.”",
          "That became our ritual. He’d order, I’d write her name, and we’d talk. Sometimes about nothing at all, sometimes about everything. I learned that she’d passed away two years ago—that mornings had been unbearable until he found this place.",
          "“It’s quieter here,” he said. “Feels like she’s still around.”"
        ],
        visual: "Visual: A wooden table with a worn paperback book, open to a dog-eared page, next to a coffee cup. Soft, nostalgic lighting.",
        image: "https://lh3.googleusercontent.com/d/1Vc_wHrsiFL7Qvf1u_uh1N7Kk_jDMbg4t"
      },
      {
        id: "scene-4",
        title: "The Last Cup",
        text: [
          "Weeks passed like that. The city outside shifted from gray to pale blue, then back to snow again. But one morning, his seat was empty. I waited. Another day passed. Then another.",
          "On the third morning, I found his cup still sitting on the table, half full, a ring of coffee dried along the rim. A folded napkin lay beneath it. On it, a single word written in his neat, careful handwriting:",
          "Anna.",
          "No note, no explanation. Just the name.",
          "The sunlight hit the table then, warming the wood where his hands used to rest. The noise of the café swelled around me—the laughter, the orders, the music—but for a moment, it all faded."
        ],
        visual: "Visual: A half-full coffee cup on a table next to a folded napkin with the handwritten name 'Anna' on it. A shaft of sunlight illuminates the empty chair.",
        image: "https://lh3.googleusercontent.com/d/1D34L09OYU5X0G-vM6712gVJIjBD5k1hp"
      },
      {
        id: "scene-5",
        title: "What a Third Place Really Means",
        text: [
          "I realized that for him, this café wasn’t just a place to drink coffee. It was a bridge between what was gone and what remained. And for me, it became something else—a place to learn how to see people beyond the surface of their names.",
          "Sometimes, when the morning light slants through those same fogged windows, I still glance toward that empty seat.",
          "Maybe that’s what a third place really is—not an escape from life, but a pause within it.",
          "A place where, for a few quiet minutes, you can breathe, remember, and gather enough courage to keep going."
        ],
        visual: "Visual: A wide shot of the cozy café corner, empty but filled with warm, golden morning light. Dust motes dancing in the air.",
        image: "https://lh3.googleusercontent.com/d/1PvgAHf9kTkGk7YxrDHWcMnOnG0WFxHCu"
      }
    ],
    ending: {
      text: "Maybe that’s what a third place really is—not an escape from life, but a pause within it. A place where, for a few quiet minutes, you can breathe, remember, and gather enough courage to keep going.",
      visual: "Visual: A single coffee cup sitting on a windowsill, steam rising against the glass, blending with the winter frost outside.",
      image: "https://lh3.googleusercontent.com/d/1r-0yGluAETSPjDHulQYFP6gepqDOG5g_"
    }
  },
  storyTwo: {
    theme: 'night',
    title: "The Sound Between Us",
    subtitle: "Some stories don’t start with words — they start with sound.",
    intro: {
      text: "Chicago at dusk was never quiet. Even inside the Starbucks on Clark and Erie, the city hummed — trains, traffic, conversations, the soft spill of music from overhead speakers. It was here, in the between-hours of evening, that Ethan and Lena began a story stitched together not by dialogue, but by melody, rhythm, and the gentle noticing of two people finding each other inside the noise.",
      microcopy: "They were two strangers sharing the same time slot, until a hummed melody became a shared language."
    },
    scenes: [
      {
        id: "s2-scene-1",
        title: "Noise, Silence, and the Between Hours",
        text: [
          "Some songs are written in noise — others, in silence.",
          "For Ethan, the city was never quiet. Even inside the Starbucks on Clark and Erie, the sounds of Chicago slipped through the glass — the distant clatter of the L train, the low thrum of traffic, a fragment of someone’s playlist leaking from a passing car. It was evening, that blurred hour when office lights dimmed and the city exhaled. Neon streaked across the rain-glazed pavement, and the café windows turned into half-mirrors, reflecting strangers who lingered with their paper cups.",
          "Ethan sat by one of them, his laptop open, a half-finished melody looping through his headphones. Around him, conversations rose and faded like waves. It wasn’t peace he came here for — it was movement. The noise steadied him.",
          "He had started calling it his “between hours” — the time after his design-firm job ended but before he had to face his own quiet apartment. Here, he could pretend the half-written songs on his screen mattered."
        ],
        visual: "Visual: Ethan formed of round clay beads, sitting by a window. Outside, streetlights glow with soft halos on wet pavement in the night.",
        image: "https://lh3.googleusercontent.com/d/1GbZXjzamFqchyF2hBz8zmzDWz-jww0sc"
      },
      {
        id: "s2-scene-2",
        title: "The Girl Who Hummed His Song",
        text: [
          "That was when he noticed her. Lena. She came in most nights just before closing, still in her work blazer, always with an energy that felt out of sync with the hour — tired, but alive. She’d order a vanilla latte, then sit near the counter, editing something on her tablet while absently mouthing the words to whatever was playing overhead. Her earbuds hung loosely around her neck; sometimes she’d hum, barely audible, a tune that slipped between the café noise like a secret.",
          "At first, they were two regulars sharing the same time slot — a polite nod, a half-smile when their eyes met. But one Wednesday, she stopped at his table.",
          "“You’re here every night,” she said, grinning. “Do they pay you rent for this seat?”",
          "He laughed. “Not yet. Thinking about asking.”",
          "“Music?” she asked, tilting her head toward his screen.",
          "Ethan hesitated. “Trying to be,” he said.",
          "She smiled, a little mischievous. “You look like someone trying to hear something no one else can.”",
          "That line stuck with him. Trying to hear something no one else can.",
          "After that, their routines began to overlap. Lena sometimes chose the table near his. She’d hum along to the playlist, tap her fingers against her cup in rhythm, occasionally throw him a glance when a song caught her ear. They spoke more — light, fragmentary things: a complaint about deadlines, a joke about the barista’s endless jazz playlist, the unspoken rhythm of two people circling the same orbit. Ethan began to time his work to her presence, measuring progress not by chords written but by how long she stayed."
        ],
        visual: "Visual: Lena, a clay figure of soft round shapes, holding a cup. Warm lighting radiates from her friendly, warm gesture.",
        image: "https://lh3.googleusercontent.com/d/1il90kRS6T0hCoS5j95GunftQeGVqiflA"
      },
      {
        id: "s2-scene-3",
        title: "A Melody Returned",
        text: [
          "Then one night, it happened. As she passed his table, she hummed a melody — one he knew instantly. His melody. A demo he had uploaded months ago under an alias, forgotten after fifty listens. She didn’t notice his reaction, but Ethan froze, pulse hammering. Hearing his song come out of her voice felt like being seen without warning.",
          "That night he couldn’t sleep. He opened his laptop and listened again. The track was raw, uneven, but alive. Notes started falling into place. The line he’d been searching for finally came to him. He wrote until the city went quiet. On the screen, one lyric remained:",
          "If I had to say one thing today — I like you, and the song is yours.",
          "He stared at it for a long time. Then, afraid of its honesty, he pressed delete.",
          "The next evening, she came again. “Rough day?” she asked as he rubbed his eyes.",
          "“Something like that.”",
          "She smiled, setting her cup down beside him. “You should write about it. Music’s cheaper than therapy.”",
          "Her teasing stayed with him. Later that night, he typed the lyric again — slower this time, as if testing the weight of his own courage.",
          "The following afternoon, he slipped a note to the barista. “Could you write this on her cup tomorrow?”",
          "The barista read it aloud. “You sure? That’s bold.”",
          "“I know,” he said quietly. “That’s why I might regret it.”"
        ],
        visual: "Visual: Two clay coffee cups on a table. Musical notes represented as small round clay beads floating gently between them.",
        image: "https://lh3.googleusercontent.com/d/1GTnN-m-z4ngDhBq_pYlOIxUV_kppFWbO"
      },
      {
        id: "s2-scene-4",
        title: "Silence, the Cruelest Sound",
        text: [
          "But the next day, Lena didn’t come. Nor the next.",
          "Her absence hung heavier than the noise. The untouched latte, the fading steam — they mocked his sudden hope. Maybe silence really was safer.",
          "A week later, as he was leaving, a small poster caught his eye near the door:",
          "Local Artist Spotlight — Submit your music to be featured in-store.",
          "He almost ignored it. Then he heard her voice again in memory: You look like someone trying to hear something no one else can. That night, he uploaded his track — the one built from fragments of her humming. He hesitated before hitting send, then exhaled and closed his laptop."
        ],
        visual: "Visual: An untouched latte on the counter. The empty seat illuminated by a lonely, warm streetlight halo from outside.",
        image: "https://lh3.googleusercontent.com/d/1p5hGSieYdJvehrwQ2TNDOxc_3O5ArA3A"
      },
      {
        id: "s2-scene-5",
        title: "The Song Between Them",
        text: [
          "Days passed. Then, one cold Friday, snow dusted the streets and the café was warm with chatter. Ethan walked in, brushing flakes from his hair — and froze.",
          "His song was playing.",
          "The opening guitar riff floated above the hiss of espresso machines. His heartbeat matched its rhythm. He turned toward the counter — and there she was.",
          "Lena stood beside the barista, cheeks flushed, a scarf wrapped tight around her neck. She met his eyes, smiling. “I didn’t know it was yours,” she said. “Our agency helped curate songs for this program. When I heard it, I thought — this sounds like the guy who never finishes his coffee.”",
          "Ethan laughed, relief and disbelief colliding. “Guess I finally finished one.”",
          "She held up her latte. On the cup, written in green marker, were two words: Keep writing.",
          "Outside, the snow fell harder, muting the city’s edges. Inside, his song filled the space between them — not loud, just steady.",
          "Later that night, he reopened the file and renamed it.",
          "Third Place.",
          "Because courage, he realized, wasn’t about shouting your truth. It was about giving it shape, letting it live in the noise — the noise of trains, and traffic, and people — and believing that somewhere in it, someone might hear you."
        ],
        visual: "Visual: Ethan and Lena reuniting. Clay figures with round, friendly shapes. Snow falling outside, illuminated by streetlights.",
        image: "https://lh3.googleusercontent.com/d/1oUd3R-tBzeeQuVUNfuYGmMQuVc70ZU7d"
      }
    ],
    ending: {
      text: "In the noise of the city, in the quiet between two people, a song became a place — their place. He named it Third Place.",
      visual: "Visual: A table with two cups and an open notebook. Musical lines swirling up like steam, glowing softly in the night.",
      image: "https://lh3.googleusercontent.com/d/1Zv3g7n6EJivl7srWNnDE-Vbwp8LHvuqk"
    }
  },
  personal: {
    theme: 'personal',
    title: "The Truth Between Pages",
    subtitle: "A personal story of creativity, fear, vulnerability — and connection.",
    intro: {
      text: "Some stories are built from imagination. Others begin the moment we tell the truth — to someone else, or to ourselves. This is the story of how I learned to choose truth over perfection, courage over silence, and connection over achievement.",
      microcopy: "Behind every polished page lies a messy draft, and behind every creator lies a human waiting to be seen."
    },
    scenes: [
      {
        id: "p-scene-1",
        title: "Where Stories Begin",
        text: [
          "Some stories are born from imagination. Others are born the moment someone finally tells the truth—to themselves.",
          "If you were sitting in the audience right now, you would see an image behind me: a dimly lit desk, a blank page, and a pen hovering in hesitation. That is the place where most of my stories begin—not with brilliance, but with doubt.",
          "For most of my life, I believed that success meant creating something perfect. I grew up always trying to express the worlds in my head: writing stories, sketching characters, even redesigning entire systems just because I felt they could be better. When I later learned about the Creator archetype from the PMAI test, it made immediate sense. Creators—Commaille writes—seek meaning through making. They want to bring something new into the world that reflects their inner vision.",
          "And that has always been me."
        ],
        visual: "Visual: Dimly lit desk with crossed-out papers. A spotlight on a single blank sheet. Atmosphere of hesitation.",
        image: "https://lh3.googleusercontent.com/d/1U3hZs60hu1uE2JVFROBk_hXxJl0qQJHS"
      },
      {
        id: "p-scene-2",
        title: "When Perfection Becomes the Enemy",
        text: [
          "What I didn’t know was that this same impulse would one day become the source of my greatest insecurity.",
          "A few years ago, I was working on a story—one I hoped would define me. It was ambitious, intricate, filled with symbolism and emotional depth. But the more I revised it, the further it slipped away from me. Every sentence felt slightly wrong. Every scene felt incomplete. I kept polishing until the polishing became erasure.",
          "This is where the shadow side of the Creator emerged: perfectionism.",
          "Instead of building something, I was dismantling myself. Behind me now, imagine that blank page filling with red marks—crossed-out lines, rewritten paragraphs, unfinished ideas. That was my mind.",
          "During that time, I tried to hide behind optimism. According to PMAI, the Innocent archetype seeks harmony, believes in ideal outcomes, and avoids conflict—especially internal conflict. I kept telling myself:",
          "“It will work out. I just need more time.”",
          "“I can’t show it to anyone yet—it’s not ready.”",
          "But the truth was this: it wasn’t harmony I was protecting.",
          "It was fear."
        ],
        visual: "Visual: Animated red marks accumulating on paper. Crumbled paper balls. Lighting shifting to a cooler, more oppressive tone.",
        image: "https://lh3.googleusercontent.com/d/1Imoc4EorbyaJcO7G80NBsa5F3_LADdYl"
      },
      {
        id: "p-scene-3",
        title: "The Truth That Broke Through",
        text: [
          "Then something small—but life-changing—happened.",
          "I shared a tiny piece of the story with a close friend. I expected criticism. Instead, she said something I never forgot: “I don’t care if it’s perfect. I just want to know what you feel.”",
          "That line landed with the weight of revelation.",
          "For the first time, I understood that storytelling isn’t a puzzle to solve or a monument to build. It’s a relationship.",
          "A bridge.",
          "A hand extended.",
          "Suddenly, everything clicked: My problem wasn’t that the work was imperfect. My problem was that I believed creativity was about achievement—when in reality, it is about connection."
        ],
        visual: "Visual: Abstract silhouettes of two hands appearing. A soft light connecting them. Warmth returning to the scene.",
        image: "https://lh3.googleusercontent.com/d/1Hmv4eL7Z7wUU1H9rXQFVuqSdH_74YbQ4"
      },
      {
        id: "p-scene-4",
        title: "Writing Toward Connection",
        text: [
          "This is where the Lover archetype came alive for me. The Lover seeks closeness, authenticity, and emotional resonance. I realized that what I truly valued wasn’t the technical quality of my work—it was whether it made someone feel something.",
          "So I tried something new.",
          "I let myself be vulnerable.",
          "I rewrote the story, not to perfect it, but to tell the truth: the fear, the hope, the longing for meaning. And slowly, the writing shifted. My sentences became less ornamental and more honest. I stopped polishing away my emotions.",
          "And when I finally shared it, the reaction wasn’t applause or critique.",
          "It was a message from someone who said,",
          "“I saw myself in it.”",
          "Behind me now, the screen changes to a simple image: two silhouettes, a faint line connecting them. This is the moment I realized what “success” meant to me.",
          "It wasn’t about masterpieces. It wasn’t about meeting a standard. It wasn’t even about being understood.",
          "It was about touching someone enough that they felt less alone."
        ],
        visual: "Visual: Two abstract figures connected by a glowing thread (heartbeat line). Background soft pink-gold like a sunset.",
        image: "https://lh3.googleusercontent.com/d/1vO8onvafdfbj0MeO5OxPIcdtfkiz5Ozc"
      },
      {
        id: "p-scene-5",
        title: "The Story That Lives Because It’s Felt",
        text: [
          "Looking back through the lens of my archetypes, the story feels inevitable now:",
          "The Creator pushed me to build something honest.",
          "The Innocent reminded me to believe in the goodness of sharing it.",
          "And the Lover showed me that the worth of a story is measured not in perfection, but in resonance.",
          "That’s why today, whether I’m creating a narrative for a brand, designing a world for a script, or even crafting the stories in this course, I always carry this reminder with me:",
          "“Stories don’t live because we write them. Stories live because someone feels them.”",
          "And if I could leave you with one final image—one I hope stays with you—it would be this:",
          "A blank page again, but this time, not intimidating.",
          "Not waiting for perfection.",
          "Just waiting for connection.",
          "Because at the end of the day, the most meaningful stories aren’t the ones that impress.",
          "They’re the ones that reach out, gently, and say:",
          "“Here is my truth. Does it meet yours?”"
        ],
        visual: "Visual: Three symbolic icons arranged harmoniously: A Pen (Creator), A Flower (Innocent), A Heartbeat Line (Lover).",
        image: "https://lh3.googleusercontent.com/d/1-bo5PZOsAZu0dqDLdCVLeL_3BKKui98k"
      }
    ],
    ending: {
      text: "A blank page again — but this time, not intimidating. Not waiting for perfection. Just waiting for connection. Because the most meaningful stories aren’t the ones that impress. They’re the ones that reach out, gently — and say: “Here is my truth. Does it meet yours?”",
      visual: "Visual: A clean, warm white sheet of paper in soft light. A pen resting nearby. A sense of peace.",
      image: "https://lh3.googleusercontent.com/d/10AVhXog6-0RcuXB0j0YpTfhLCinhzlXN"
    }
  },
  strategy: {
    title: "Transmedia Strategy",
    subtitle: "Extending Stories Beyond the Cup",
    intro: "The story world of The Wrong Name and The Sound Between Us is rooted in Starbucks’ “third place” philosophy—a space where ordinary routines turn into extraordinary emotional encounters. This transmedia strategy expands that world beyond the physical café, allowing audiences to enter, feel, and participate in the stories across video, physical spaces, and the Starbucks App.",
    channels: {
      video: {
        id: "channel-1",
        title: "Short-form Video",
        subtitle: "Cinematic micro-stories that invite audiences into the world",
        description: "Short-form video acts as the gateway into the Starbucks story universe. Key moments from both stories are adapted into 15–30 second visual vignettes—highly emotional, sound-driven, and designed to spread organically.",
        visualPrompt: "Phone screen displaying a vertical video with clay UI elements. Scene shows a cup labeled Anna and musical notes.",
        whyItWorks: [
          "Gen Z & Millennials live on TikTok / Reels",
          "Emotional micro-stories spread effectively",
          "Music & lighting enhance immersion"
        ]
      },
      instore: {
        id: "channel-2",
        title: "In-Store Experiences",
        subtitle: "Turning physical cafés into emotional storytelling spaces",
        description: "Starbucks cafés become the living extension of the narrative world. Customers don’t just read the stories—they step into them through sensory experiences.",
        visualPrompt: "A clay illustration of a cozy cafe corner. A speaker on a table emitting sound waves, and a wall filled with paper cups.",
        modules: [
          { title: "“Listen Here” Tables", description: "Speakers at selected tables play curated “Local Artist Spotlight” tracks." },
          { title: "“Names That Matter” Wall", description: "Customers write names of important people on cups and hang them on a community wall." },
          { title: "Story Fragments", description: "Poetic excerpts printed on sleeves, napkins, and signage." }
        ]
      },
      app: {
        id: "channel-3",
        title: "The Starbucks App",
        subtitle: "A digital archive of memories, connections, and story discoveries",
        description: "The Starbucks App unifies the story world into an ongoing experience. Through digital “story cards” and monthly reflection prompts, the app becomes a place where fictional narratives and real customer memories merge.",
        visualPrompt: "A clay-style interface of the Starbucks app showing a 'Story Card' unlocking animation.",
        modules: [
          { title: "Digital Story Cards", description: "Users unlock illustrated scenes from stories when ordering at certain times." },
          { title: "Reflection Prompts", description: "Monthly prompts like “Describe a moment in a Starbucks café that stayed with you.”" }
        ]
      }
    },
    ending: {
      text: "Together, these three channels create a unified transmedia ecosystem where stories move across screens, tables, soundscapes, and daily rituals. Whether through a whispered melody, an unfinished lyric, or a name written on a cup, every touchpoint becomes part of a shared emotional world — a world rooted in Starbucks’ identity as a third place for connection.",
      visual: "Visual: A paper cup, a musical line, and a name tag converging into a heart shape in the center."
    }
  }
};
