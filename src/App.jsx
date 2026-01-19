import { useState, useMemo, useEffect, useCallback } from "react";
import { ImageCard } from "./components/ImageCard.jsx";
import { FilterDropdown } from "./components/FilterDropdown.jsx";
import { motion } from "framer-motion";
import Masonry from "react-masonry-css";
import { Button } from "@/components/ui/button.jsx";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog.jsx";
import { Heart, ArrowDown, Sparkles, ArrowUp, Search } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner.jsx";
import { ImageWithFallback } from "./components/ImageWithFallback.jsx";
import { ThemeToggle } from "./components/ThemeToggle.jsx";
import "./App.css";

import { Footer } from "./components/Footer.jsx";

const mockImages = [
  {
    id: "1",
    title: "Dark Elegance in Suit",
    prompt:
      "A medium shot of an attractive man with dark hair and a beard, dressed in a sharp dark three-piece suit. He has a dark overcoat casually resting on his shoulders. He is adjusting his cuff with one hand, revealing a white shirt cuff. Dark, rectangular sunglasses obscure his eyes. The background is dark and out of focus, emphasizing the subject. The image has a cool color palette and a cinematic feel, with soft shadows and controlled lighting.",
    imageUrl: "/images/1.jpeg",
    tags: ["suit", "formal", "cinematic"],
  },
  {
    id: "2",
    title: "Sophisticated Office Portrait",
    prompt:
      "Hyper-realistic 8K full-body portrait of a man with my exact face from the uploaded photo, seated on a wooden chair beside a dark-toned table. Right leg crossed over left, polished black leather shoes reflecting subtle light. Right hand on leg, left elbow on table supporting his head, two fingers at the temple in a thoughtful pose. He is wearing a tailored charcoal gray suit over an open-collar striped white shirt, no tie. Upright yet relaxed, exuding sophistication.",
    imageUrl: "/images/2.jpeg",
    tags: ["suit", "formal", "office"],
  },
  {
    id: "3",
    title: "Cinematic Pigeon Storm",
    prompt:
      "A hyper-realistic cinematic black-and-white portrait of the user standing in an open field, shot from an extreme low angle looking slightly upward, creating a dramatic towering silhouette. He is wearing a long dark overcoat with both hands in his pockets, standing perfectly still with an intense, stoic expression. Take only the exact facial features from the user's reference photo — preserve all face proportions, skin tone, and hairstyle exactly. Hundreds of pigeons are frozen mid-flight around him, with some close to the camera, wings blurred for depth and motion, others far away forming a scattered pattern across the cloudy, overcast sky. The foreground birds should frame the subject naturally, creating a sense of movement and chaos around his stillness. Lighting is soft but contrasty, with deep shadows and clean highlights — think fine art black-and-white photography. Subtle fine 35mm film grain, Leica M11 + Summicron lens look, sharp subject focus with slightly softer vignette edges. Hyper-detailed 8K super-resolution, moody and editorial fashion campaign atmosphere, timeless and surreal.",
    imageUrl: "/images/3.jpeg",
    tags: ["creative", "cinematic", "monochrome"],
  },
  {
    id: "4",
    title: "Window Blind Shadows",
    prompt:
      "A dramatic, low-key, cinematic close-up portrait of a young man wearing a black turtleneck. He is sitting on a wooden chair, facing forward with his arms crossed over the chair's back. The scene is lit by a single, harsh, side light that casts long, parallel shadows across his face and body, mimicking the pattern of window blinds. The background is a plain, dark wall. The colors are muted and monochromatic, with high contrast between light and shadow. The photo style is high-resolution and sharp.",
    imageUrl: "/images/4.jpeg",
    tags: ["creative", "cinematic", "monochrome"],
  },
  {
    id: "5",
    title: "Professional Spotlight",
    prompt:
      "A confident man in a sharp dark suit and tie, standing against a black background with dramatic spotlighting above his head. He is smiling proudly, holding his jacket over his shoulder with one hand, while the other hand rests casually in his pocket. The mood is powerful, elegant, and professional, highlighting success and charisma.",
    imageUrl: "/images/5.jpeg",
    tags: ["suit", "formal", "professional"],
  },
  {
    id: "6",
    title: "Rooftop Nightscape",
    prompt:
      "8K cinematic wide shot based on the uploaded reference image. A man is sitting on the edge of a tall rooftop at night, wearing a dark brown leather jacket, a black t-shirt, slim black jeans, and black boots. A dramatic city skyline with glowing bokeh lights is in the background. Strong backlight creates a halo effect, with deep shadows and high contrast. Artistic dark cinematic atmosphere, superstar portrait vibe, moody and intense aesthetic.",
    imageUrl: "/images/6.jpeg",
    tags: ["urban", "cinematic", "casual"],
  },
  {
    id: "7",
    title: "Noir Hero Portrait",
    prompt:
      "Cinematic black and white portrait of a confident man (using the same face, hair, and facial hair) standing against a dark background, wearing glasses and a fitted black t-shirt. The pose is thoughtful with one hand near the chin and the other arm crossed, showcasing sharp facial detailing, muscular body fitness, dramatic shadows, and high-resolution cinematic lighting for a powerful and stylish look.",
    imageUrl: "/images/7.jpeg",
    tags: ["monochrome", "cinematic", "casual"],
  },
  {
    id: "8",
    title: "Elegant Overcoat",
    prompt:
      "A medium shot of an attractive man with dark hair and a beard, from an uploaded picture, dressed in a sharp dark three-piece suit. He has a dark overcoat casually resting on his shoulders. He is adjusting his cuff with one hand, revealing a white shirt cuff. Dark, rectangular sunglasses obscure his eyes. The background is dark and out of focus, emphasizing the subject. The image has a cool color palette and a cinematic feel, with soft shadows and controlled lighting.",
    imageUrl: "/images/8.jpeg",
    tags: ["suit", "formal"],
  },
  {
    id: "9",
    title: "Tuxedo Mirror Reflection",
    prompt:
      "Transform the uploaded portrait into an elegant black-and-white editorial style photograph. Keep the exact facial features, skin texture, and hairstyle of the original person — no changes to identity. Scene: The person is standing in front of a mirror, adjusting their suit collar with both hands, in a classic preparation moment. Outfit: Black tuxedo jacket, crisp white shirt, minimal tie (or no tie for a modern look). Composition: One side shows the back of the person’s head and shoulders slightly blurred, while the mirror clearly shows their face, focused and elegant. Lighting: Soft, diffused natural light from the side, high-contrast black-and-white tones, subtle shadows for depth. Mood: Classy, calm, cinematic, and sophisticated — a luxury fashion magazine editorial vibe. Resolution: Ultra-realistic, high detail, 4K quality.",
    imageUrl: "/images/9.png",
    tags: ["suit", "formal", "monochrome"],
  },
  {
    id: "10",
    title: "Golden Hour Sweater",
    prompt:
      "Transform my picture to a portrait with fair skin, wearing a ribbed beige sweater. Soft golden hour lighting casts gentle highlights and warm shadows. Posed against a dark blurred background, cozy and introspective mood, high-detail, professional lifestyle photography. Also, wear a gentleman's suit perfectly. Use 100% of my uploaded face and enhance to Ultra HD 8K resolution.",
    imageUrl: "/images/10.jpeg",
    tags: ["casual", "creative"],
  },
  {
    id: "11",
    title: "Urban Stone Wall",
    prompt:
      "Hyper-realistic portrait of a young man, 165 cm, styled like the reference. Dark urban stone-brick background. Leaning forward on a wall, both hands on the edge, body angled to the camera. Head tilted down, eyes locked on the lens, confident vibe. Outfit: loose black shirt, black cargo pants, black-and-white shoes. Natural diffused light, moody cinematic look.",
    imageUrl: "/images/11.jpeg",
    tags: ["urban", "casual"],
  },
  {
    id: "12",
    title: "Mediterranean Summer",
    prompt:
      "A hyper-realistic portrait of a young man sitting on large, smooth white rocky formations under natural sunlight. He is wearing a loose, slightly crumpled beige linen shirt with the top buttons open, paired with wide white trousers. His shirt gives a relaxed summer vacation vibe. He is leaning back casually with one arm resting on the rock and the other on his knee, looking slightly to the side. He is wearing slim black rectangular sunglasses, and his hairstyle is short, slightly messy, and natural. The sunlight casts soft shadows across his outfit and the textured rocks. The overall atmosphere is calm, stylish, and Mediterranean-inspired. The face should match exactly with the reference photo.",
    imageUrl: "/images/12.jpeg",
    tags: ["casual", "summer", "nature"],
  },
  {
    id: "13",
    title: "Jerusalem Keffiyeh Portrait",
    prompt:
      "Edit the uploaded image with high precision. Keep everything exactly as it is: I am standing in a three-quarter pose, my body slightly turned to the left with my right shoulder closer to the camera. My head is turned slightly towards the camera, looking directly with a confident expression. My right hand is raised, touching the edge of the keffiyeh on my shoulder, while my left arm rests naturally by my side. I am wearing a black shirt with my sleeves rolled up, a Rolex watch, and sunglasses. The black and white Palestinian keffiyeh is wrapped around my neck, flying backward in the wind. The background shows the Dome of the Rock in Jerusalem and the Old City walls, with warm golden lighting. Maintain the precise facial features, beard, skin tone, and expression.",
    imageUrl: "/images/13.jpeg",
    tags: ["urban", "creative"],
  },
  {
    id: "14",
    title: "Staircase Silhouette",
    prompt:
      "Convert this image into a photorealistic, high-contrast black-and-white portrait of a light, rugged, muscular man standing confidently on a staircase, wearing a cap backwards. He is wearing a loose, white shirt with the sleeves rolled up, revealing a toned physique. The lighting is dramatic, with a single strong light source from above casting deep shadows across his face and body, obscuring his facial features in silhouette. The background is a deep, absolute black, enhancing the quality. Make it ultra-realistic, keeping face details intact.",
    imageUrl: "/images/14.jpeg",
    tags: ["monochrome", "creative"],
  },
  {
    id: "15",
    title: "Burgundy & Slate Portrait",
    prompt:
      "Transform into a sophisticated man in a dark tailored suit who stands against a backdrop divided into rich burgundy and muted slate grey. The cinematic lighting casts sharp shadows and highlights his strong features, creating an editorial portrait full of intensity, elegance, and modern charisma. Size 1024x1024.",
    imageUrl: "/images/15.jpeg",
    tags: ["suit", "formal", "creative"],
  },
  {
    id: "16",
    title: "Urban Walk with Suspenders",
    prompt:
      "Street style photo showing a charming man walking on an urban street illuminated by diffused lights in the background. He wears a white dress shirt with folded sleeves, black suspenders, and elegant dark pants. With round sunglasses and a flashy ring, he adjusts the glasses with a confident attitude, creating a modern and stylish men's fashion scene.",
    imageUrl: "/images/16.jpeg",
    tags: ["urban", "casual", "fashion"],
  },
  {
    id: "17",
    title: "Majesty with Black Horse",
    prompt:
      "Ultra-realistic, 8K resolution cinematic image of a person crouching beside a powerful black horse in a snow-covered mountainous landscape. Use the face from the uploaded image, keeping the facial features exactly the same. He has wavy hair and wears dark sunglasses, a cozy black sweater, grey cargo pants, and black boots. He crouches with one knee bent, holding the reins of the horse with a relaxed yet confident posture. The horse is muscular, with a glossy jet-black coat, flowing mane, and expressive eyes, wearing a simple leather halter. Snow blankets the ground with footprints and scattered rocks visible. In the background, soft-focus snow-covered hills, pine trees, and distant mountain peaks stretch under a clear blue sky. Snowflakes gently fall around them, adding depth and softness to the scene. The lighting is soft and natural, highlighting details like the texture of the snow, fabric folds, and hair strands. The overall mood is calm, adventurous, and majestic, evoking a sense of freedom and harmony with nature.",
    imageUrl: "/images/17.jpeg",
    tags: ["creative", "nature"],
  },
  {
    id: "18",
    title: "Library Armchair Reader",
    prompt:
      "In an opulent, dimly-lit library lined with ancient tomes and dark wood shelves, an introspective man sits with one leg crossed over the other in a green velvet armchair, reading an old book. A single golden desk lamp lights his face and hands, throwing long shadows across the polished floor. He’s wearing casual clothing. Ultra-detailed 4K, warm cinematic tones, 50mm lens, shallow focus on hands and face, ambient shadows.",
    imageUrl: "/images/18.jpeg",
    tags: ["casual", "cinematic"],
  },
  {
    id: "19",
    title: "Solitude in the Rain",
    prompt:
      "Under a single flickering streetlamp in an otherwise empty street, the subject stands in profile, head bowed as rain pours steadily, turning the asphalt into a reflective black mirror. Water streams down his cheeks and neck in clean rivulets. The light from above carves out sharp shadows along his jawline and collarbone, haloing the subject in a quiet cinematic glow. The man is wearing baggy jeans and a light dark jacket that are soaked. Style: Close-up portrait, 50mm DSLR lens, f/1.4, shallow depth of field with bokeh in the background. Ultra-realistic skin textures with glistening water detail, hyper-detailed wet hair strands, 8K resolution, 4:3 crop. Split-key lighting from the lamp above and natural falloff into shadow behind. Mood: Introspective solitude, frozen in thought.",
    imageUrl: "/images/19.jpeg",
    tags: ["urban", "cinematic", "creative"],
  },
  {
    id: "20",
    title: "Hollywood Sign Streetwear",
    prompt:
      "A stylish man, 100% same face as reference, wearing modern streetwear: bomber jacket, sneakers, and slim jeans, standing on a trail overlooking the Hollywood Sign. A cinematic West Coast lifestyle portrait, DSLR HDR clarity, 8K resolution, 16:9.",
    imageUrl: "/images/20.jpeg",
    tags: ["urban", "casual", "fashion"],
  },
  {
    id: "21",
    title: "Titanic Flooding Corridor",
    prompt:
      "Hyper-realistic 8K cinematic close shot of me (keep the same face and hair as reference) wading through the Titanic’s flooding corridor. I am dressed in soaked 1912-era clothing: white shirt, suspenders, vest half-open, and trousers. The shirt is wet and sticking to my body. One arm is raised, gripping the pipes above for balance, while in the other hand I hold a wooden plank, trying to move through the rising water. Electric sparks burst from the ceiling wires, reflecting on the green-blue water. Expression of determination and struggle, James Cameron's Titanic style.",
    imageUrl: "/images/21.jpeg",
    tags: ["titanic", "cinematic", "creative"],
  },
  {
    id: "22",
    title: "Titanic Deck at Sunset",
    prompt:
      "Hyper-realistic 8K cinematic image of me (keep the same face and beard as reference) standing at the front railing of the Titanic’s bow, dressed in 1912 formal attire: vest, high-waist trousers, and coat. I am holding a vintage pocket watch in one hand, looking at it with focus while the other hand rests on the cold railing. Behind me, the ship’s cables, wooden deck, and smokestacks are visible. The ocean glimmers under the sunset. Natural, candid expression, not posed.",
    imageUrl: "/images/22.jpeg",
    tags: ["titanic", "cinematic"],
  },
  {
    id: "23",
    title: "Titanic Ballroom Elegance",
    prompt:
      "Ultra-realistic, 8K cinematic portrait of the same person with exact same facial features. He is inside the Titanic’s grand ballroom, dressed in a black tuxedo with a bow tie, standing confidently near a grand chandelier. Warm golden light illuminates the polished floors and ornate decor. His expression is charming and confident, blending elegance with early 20th-century luxury.",
    imageUrl: "/images/23.jpeg",
    tags: ["titanic", "formal", "cinematic"],
  },
  {
    id: "24",
    title: "Titanic Lifeboat Hero",
    prompt:
      "Ultra-realistic, 8K cinematic portrait of the same person with exact same facial features. He is on the Titanic’s lifeboat at night, wearing a slightly rugged coat, holding a lantern that casts warm light on his face. The ocean around him is dark and dramatic, with icebergs in the distance. His expression shows determination and courage, evoking a heroic survival moment.",
    imageUrl: "/images/24.jpeg",
    tags: ["titanic", "cinematic", "creative"],
  },
  {
    id: "25",
    title: "Titanic First-Class Promenade",
    prompt:
      "Ultra-realistic, 8K cinematic portrait of the same person with exact same facial features. He walks along the Titanic’s first-class promenade deck during a starry night, wearing a tailored suit with a pocket watch chain. Soft moonlight reflects on the calm sea, and the ship’s lights create a luxurious atmosphere. His expression is serene yet reflective, embodying the glamour and mystery of the era.",
    imageUrl: "/images/25.jpeg",
    tags: ["titanic", "formal", "cinematic"],
  },
  {
    id: "26",
    title: "All-Black Studio Portrait",
    prompt:
      "Create an ultra-realistic full-body studio portrait of a young me, keeping the same face details, seated confidently on a wooden stool against a dark black background. He wears a sleek all-black outfit: fitted suit jacket, black dress shirt slightly unbuttoned, slim trousers, and polished dress shoes. His pose is elegant and composed, with one hand resting on his thigh and the other in his pocket, exuding confidence and sophistication. Lighting is dramatic yet balanced, highlighting his facial features, suit textures, and creating subtle shadows for depth. Editorial fashion photography style, cinematic atmosphere, photorealistic, 4K resolution.",
    imageUrl: "/images/26.jpeg",
    tags: ["suit", "formal", "professional"],
  },
  {
    id: "27",
    title: "Burning Mask Portrait",
    prompt:
      "Cinematic portrait of a man holding a cracked, burning mask in front of his face. The mask has flames on one side and is partially broken. The man stares at it seriously, wearing a beige sweater. Dark background, moody lighting, symbolic theme of identity and transformation.",
    imageUrl: "/images/27.jpeg",
    tags: ["creative", "cinematic"],
  },
  {
    id: "28",
    title: "Intense Monochrome Portrait",
    prompt:
      "Black and white ultra-realistic portrait of a man looking intensely at the camera with a furrowed brow. Dramatic lighting from above, textured sweater, visible skin pores, and light sweat. Studio background completely black. Raw emotion, high-contrast monochrome style.",
    imageUrl: "/images/28.jpeg",
    tags: ["monochrome", "creative"],
  },
  {
    id: "29",
    title: "Luxury Car Tuxedo",
    prompt:
      "Create an ultra-realistic image. A stylish, confident man from the uploaded photo sits in the driver's seat of a luxury black car with the window down. He has a trimmed beard and wears dark, rectangular sunglasses. He is dressed in a sharp black tuxedo with a black bow tie and a white shirt, finished with a white pocket square. The face is unaltered from the uploaded photo. On his left wrist, he wears a modern black smartwatch. The car exterior is glossy and covered in water droplets, hinting at recent rain. His left arm rests casually on the window, hand relaxed and visible, projecting calm authority. The background is urban, blurred out for a bokeh effect, focusing all attention on the man and the car interior. Lighting is natural but moody, highlighting his face and suit with cinematic clarity and subtle reflections on the car. The mood is cool, composed, and sophisticated, suitable for a high-end fashion or luxury lifestyle editorial. Render in ultra-realistic, 8K quality with crisp textures and deep, rich color tones.",
    imageUrl: "/images/29.jpeg",
    tags: ["suit", "formal", "urban"],
  },
  {
    id: "30",
    title: "Metro Crowd in Focus",
    prompt:
      "Profile shot of me walking through a rushing metro station crowd. Everyone else is motion-blurred with trailing effects, while I remain in sharp focus with a serious expression, wearing a long trench coat. Cool blue tones dominate the scene, evoking a 35mm film aesthetic. Ambient lighting comes from train signs and station fixtures. Ratio: Portrait 3:4.",
    imageUrl: "/images/30.jpeg",
    tags: ["urban", "cinematic", "creative"],
  },
  {
    id: "31",
    title: "Noir Portrait with Red Sunglasses",
    prompt:
      "Hyper-realistic 3:4 cinematic portrait. I wear a black suit, white shirt, black tie, red-tinted sunglasses, and a specific hairstyle. Dark gradient background with haze and rim light flare. Calm, confident, serious expression. Moody, soft studio lighting. Style: 4K, editorial, noir, fashion-forward, professional.",
    imageUrl: "/images/31.jpeg",
    tags: ["suit", "cinematic", "noir"],
  },
  {
    id: "32",
    title: "Apocalyptic Double Exposure",
    prompt:
      "Cinematic double exposure of me in profile with a post-apocalyptic cityscape inside my silhouette. The inner scene shows the man walking through a destroyed, burning urban street. Buildings in ruins, glowing embers, and fire, with a dramatic sunset in the background. Moody lighting, warm tones, emotional and introspective mood, high detail, 8K resolution. Ratio 3:4.",
    imageUrl: "/images/32.jpeg",
    tags: ["creative", "cinematic", "anime"],
  },
  {
    id: "33",
    title: "European Street Style",
    prompt:
      "Use 100% face from the uploaded photo. A moody and cinematic, photorealistic fashion editorial shot of a handsome young man with black hair and a black beard, inspired by the style of the provided image. Subject & Pose: The man is captured in a full-body shot, leaning coolly against a grand, textured stone wall. He stands with his legs crossed in a relaxed, confident stance, looking off to the side with a contemplative expression, exuding an air of effortless sophistication. Attire & Details: He is impeccably dressed in a sophisticated, dark, monochromatic outfit. His ensemble consists of a form-fitting black turtleneck sweater, tailored black trousers, and polished black leather shoes. A dark, tailored overcoat is stylishly draped over his shoulders. He wears a pair of dark, classic sunglasses, adding to his mysterious and chic persona. Setting & Atmosphere: The setting is a classic European-style urban street, with the subject standing on a stone sidewalk next to an imposing architectural feature. The atmosphere is one of understated luxury, quiet confidence, and timeless style, with a touch of urban grit. Lighting & Composition: The scene is illuminated by soft, natural, overcast light that creates gentle shadows and beautifully highlights the textures of the clothing and the stone background. The composition is a well-framed full shot, using a shallow depth of field to keep the subject in sharp focus while softly blurring the immediate foreground and background. The color palette is dominated by muted, earthy tones with professional, cinematic color grading. Style Keywords: Photorealistic, Cinematic, Ultra-Detailed, 8K Resolution, Sharp Focus, Fashion Editorial, Street Style Photography, Moody, Atmospheric, Professional Color Grading, Muted Earthy Tones, Shot on a Full-Frame Camera with an 85mm f/1.8 lens.",
    imageUrl: "/images/33.jpeg",
    tags: ["urban", "casual", "fashion"],
  },
  {
    id: "34",
    title: "Urban Authority in Alley",
    prompt:
      "Urban Authority – Relaxed Stance. A hyper-realistic cinematic portrait of the uploaded person (preserve face 100%). He leans casually against a textured concrete wall in a dimly lit alley, soft ambient light casting subtle shadows. Outfit: tailored dark grey suit with open-collar white shirt. One hand in pocket, the other resting on the wall, relaxed posture, confident gaze forward.",
    imageUrl: "/images/34.jpeg",
    tags: ["urban", "suit", "casual"],
  },
  {
    id: "35",
    title: "Executive in Luxury Sedan",
    prompt:
      "Create a portrait of a man wearing an outfit: The man wears a formal, slim-fit dark navy suit with a neat, modern cut. The suit features two buttons, classic lapels with a small pin on the left chest, and a neatly folded white handkerchief in the breast pocket. He pairs it with a crisp white shirt and a navy tie with a small dot pattern. The slim-fit dark navy suit pants match the suit, falling elegantly straight. Accessorizing with a luxury watch with a black leather strap adds a masculine, modern, and classy impression. Gesture & Pose: The man sits relaxed in the back seat of a luxury sedan with premium brown leather interior. He holds and reads an open business newspaper with one hand, while the other rests on the seatback. His gaze is focused and serious on the newspaper page, conveying the impression of a busy professional. Background: The interior of a luxury car with dark brown leather seats, the side windows blurring the fast-moving cityscape, emphasizing the impression of an executive trip. Lighting: Soft natural light from the car windows highlights the face and navy suit, creating an elegant contrasting highlight. Camera: Eye-level angle from the right side, framing half-body to full-body inside the car, showcasing the luxury car interior. Photography style: premium business editorial, ultra-high-resolution 8K, realistic, cinematic, clean style, and noise-free.",
    imageUrl: "/images/35.jpeg",
    tags: ["suit", "formal", "professional"],
  },
  {
    id: "36",
    title: "Heroic Spotlight Portrait",
    prompt:
      "Ultra HD 8K hyper-detailed heroic low-angle three-quarter portrait of the character, using the exact uploaded face with 100% accuracy (no alterations). He wears a perfectly tailored gray suit with a sharp retro editorial fashion aesthetic. The subject gazes upward with a stoic and confident expression, glasses catching subtle highlights. Pure black studio background, pierced by a dramatic single spotlight that sculpts intense high-contrast chiaroscuro shadows across the face and suit.",
    imageUrl: "/images/36.jpeg",
    tags: ["suit", "cinematic", "professional"],
  },
  {
    id: "37",
    title: "Holding the Glowing Earth",
    prompt:
      "My picture with soft facial features is standing in darkness, illuminated only by a glowing, blue Earth floating gently between his hands. His expression is calm and introspective as he looks down at the planet. The background is completely black, emphasizing the ethereal glow of the Earth and the subtle lighting on his face and fingers. The scene is cinematic, mysterious, and slightly futuristic, with a magical or surreal atmosphere.",
    imageUrl: "/images/37.jpeg",
    tags: ["creative", "cinematic"],
  },
  {
    id: "38",
    title: "Wet Skin Monochrome",
    prompt:
      "A highly detailed black and white portrait of a man (fit the attached image) with a rugged, textured face, wet skin glistening under soft, directional lighting. The image captures half of his face, emphasizing the forehead, eye, nose, and mouth, with water droplets and small bubbles on his skin, creating a sense of moisture and intensity. His eye is sharp and piercing, with a contemplative expression. The background is completely black, enhancing the dramatic contrast and highlighting the contours and textures of his face. The lighting accentuates the natural details of his skin, stubble, and facial features, creating a moody, cinematic atmosphere. The overall composition is close-up, emphasizing raw emotion and the tactile quality of the wet skin.",
    imageUrl: "/images/38.jpeg",
    tags: ["monochrome", "creative"],
  },
  {
    id: "39",
    title: "Director's Chair on Film Set",
    prompt:
      "Use 100% face from the uploaded photo. A moody and cinematic, photorealistic full-body shot of a handsome young man with black hair, seated in a classic black director's chair on a film set. Subject & Pose: The man is captured in a contemplative and powerful pose, leaning back with his hands clasped together near his face. His legs are extended, with one foot propped up on a wooden equipment box, exuding an air of quiet confidence and authority. Attire & Details: He is impeccably dressed in a sleek, dark, tailored suit that emphasizes his sharp silhouette against the dramatic lighting. Setting & Atmosphere: The setting is a professional film or photo studio, filled with authentic equipment like a large fan, studio lights on stands, and cables snaking across the floor. The air is thick with cinematic haze or smoke, creating a mysterious, atmospheric, and behind-the-scenes mood. Lighting & Composition: The lighting is the key element: dramatic and high-contrast, reminiscent of the chiaroscuro style. A powerful, warm spotlight positioned behind and above the subject acts as a strong backlight, creating a brilliant rim light that outlines his form and separates him from the dark, shadowy background. The composition is a well-framed shot that places the subject as the undeniable center of power and creativity. Photorealistic, Cinematic, Ultra-Detailed, 8K highest Resolution, Very sharp Focus, Dramatic Lighting, High Contrast, Chiaroscuro, Rim Lighting, Backlight, Moody, Atmospheric, Volumetric Haze, Film Set Photography, Professional Color Grading, Shot on a Full-Frame Camera with a 50mm f/1.4 lens.",
    imageUrl: "/images/39.jpeg",
    tags: ["cinematic", "professional", "creative"],
  },
  {
    id: "40",
    title: "All-Black Charisma",
    prompt:
      "Edit to a stylish man in a sleek, all-black outfit who poses confidently against a pitch-black background. He wears a tailored black suit, a black shirt with the top buttons open, black sunglasses, and a well-groomed beard, exuding charisma and mystery. A luxury wristwatch glints on his left wrist. The lighting is dramatic, highlighting his facial features and casting soft shadows, creating a bold, high-fashion editorial look.",
    imageUrl: "/images/40.jpeg",
    tags: ["suit", "formal", "professional"],
  },
  {
    id: "41",
    title: "Speedboat Summer",
    prompt:
      "A photorealistic, high-fashion editorial photograph of a sophisticated and handsome man in his late 20s with black hair and a black beard, like your photo. Subject & Pose: The man is the picture of confident leisure, seated at the helm of a classic wooden speedboat. He leans back in the driver's seat in a relaxed, powerful pose, one arm resting on the side of the boat. He looks coolly off-camera with a contemplative expression, wearing stylish dark sunglasses. The subject has no tattoos or earrings. Attire: He is dressed in an immaculate all-white summer ensemble: a crisp, short-sleeved white shirt worn open, paired with tailored white shorts, embodying effortless elegance. Vehicle & Setting: He is in a luxurious vintage-style wooden motorboat, reminiscent of a classic Riva, featuring polished mahogany wood and cream leather seats. The boat is gliding through deep, dark blue water that ripples with the reflection of the bright sun. Lighting & Mood: The scene is bathed in bright, direct natural sunlight, creating a high-contrast, cinematic feel. The light casts sharp highlights on his features and the boat's glossy surfaces while creating deep, defined shadows. The overall mood is one of exclusive luxury, masculine confidence, and serene summer sophistication. Style & Quality Keywords: Style: Men's Fashion Editorial, Luxury Lifestyle, Cinematic, Sophisticated Travel, Nautical Elegance. Quality: Masterpiece, 8K Resolution, Photorealistic, Ultra-detailed, Sharp Focus. Technique: Shot on a 50mm lens, f/2.8, professional color grading, bright natural light.",
    imageUrl: "/images/41.jpeg",
    tags: ["summer", "casual", "fashion"],
  },
  {
    id: "42",
    title: "Motorcycle on Forest Road",
    prompt:
      "Use uploaded reference photo for exact face and hairstyle. Capture me on my modern retro motorcycle, leaning casually, seated sideways, legs apart, feet on the ground, arms crossed on handlebars. Head turned slightly left, gaze distant, calm confident expression. Outfit: dark waterproof jacket over a fitted grey t-shirt, black slim jeans, rugged boots. Motorcycle in black with metallic highlights. Scene on a winding forest road after rain, wet asphalt reflecting the overcast sky, mist curling through the trees. Soft diffused light, cool cinematic blue tones, subtle shadows enhancing a moody, adventurous vibe. Eye-level angle, 85mm lens perspective.",
    imageUrl: "/images/42.jpeg",
    tags: ["urban", "casual", "cinematic"],
  },
  {
    id: "43",
    title: "Avatar: Water Tribe Warrior",
    prompt:
      "Water Tribe Warrior: A realistic cinematic poster of an adult man with short black hair and a neat beard, wearing black-rimmed glasses. He poses dynamically and ready for combat, kneeling on one knee, slightly twisted body, with one hand raised high, using a distinctive metallic boomerang-arm hybrid weapon, where one of the boomerang blades is as sharp as the head of an axe. This weapon should look sturdy and well-made, as if it were trying to attack or defend, reminiscent of Sokka's signature weapon. He wears sturdy and layered Water Tribe warrior clothing, featuring practical blue, brown, and gray colors, with leather straps, belts, and sturdy boots, emphasizing usefulness and readiness to act in cold climates. The clothes should look worn out but durable, reflecting a non-bender's dependence on skills and equipment. The lighting is natural and sharp, typical of a slightly cloudy or sunny day in the northern neighborhood, with clear visibility. The background is a vast and open tundra landscape with scattered trees, leading to a dense forest in the distance, and several traditional wooden huts or a single cabin seen in the center, conveying a nuance of border life and harsh wilderness. Photography is done thoroughly, wide angle, with a slightly low camera angle to show vigilance and determination. The facial expression is alert, focused, and full of determination, showing intelligence and courage. The image must have a high-resolution photorealistic quality, with cool natural colors and sharp contrasts, capturing the essence of a skilled non-controlling warrior of the Water Tribe.",
    imageUrl: "/images/43.jpeg",
    tags: ["avatar", "anime", "creative"],
  },
  {
    id: "44",
    title: "Avatar: Fire Nation Battle",
    prompt:
      "The background is a fiery battlefield with a burning village in the distance, and in the distant background, a volcano is erupting in full, spewing lava and ash. High in the dramatic dark sky, a shining meteor shoots out, adding to its apocalyptic scale. The photography uses the whole body, wide angle, with a slightly low camera angle to emphasize its strength. His facial expression is firm, determined, and intense, reflecting a strong determination. The image must have high-resolution photorealistic quality, with fiery bright colors and sharp contrast, capturing the essence of the power of fire control in the midst of a catastrophic disaster.",
    imageUrl: "/images/44.jpeg",
    tags: ["avatar", "anime", "creative"],
  },
  {
    id: "45",
    title: "Avatar: Earth Kingdom Power",
    prompt:
      "Earth Controller: A realistic cinematic poster of an adult man with short black hair and a neat beard, wearing black-rimmed glasses. He is in a solid and grounded control position, legs wide open and barefoot, with arms and hands positioned as if manipulating large rocks floating or rising around him, emitting incredible power. Vibrations or cracks in the ground around his feet should be visible, emphasizing his deep attachment to the earth, reminiscent of the Earthbending style from the world of Avatar: The Last Airbender. He wears practical earthly clothing typical of the Kingdom of the Earth, in shades of green, brown, and faded white, with sturdy fabric and perhaps a little leather accent, allowing freedom of movement and reflecting a strong and unpretentious warrior style. The lighting is strong and dramatic, with a focus on highlighting the rock texture and his determined expression, perhaps with the light coming in from above if it's a cave, or the scorching sun if it's an open desert. The background is a steep rocky landscape or a vast natural cave interior, with roughly carved rock formations and a dusty atmosphere that resembles soil. The photography uses the whole body, wide angle, with a slightly low camera angle to emphasize his unshakeable strength. The expression on his face was firm, determined, and very focused, showing his relationship with the earth. The photo must have a high-resolution photorealistic quality, with a rich natural earth color and a sharp contrast, capturing the natural power of earth control.",
    imageUrl: "/images/45.jpeg",
    tags: ["avatar", "anime", "creative"],
  },
  {
    id: "46",
    title: "Avatar: Waterbending Master",
    prompt:
      "Water Controller: A realistic cinematic poster of an adult man with short black hair and a neat beard, wearing black-rimmed glasses. He is in a dynamic water control position, one leg slightly forward and arms stretched out gracefully, actively manipulating and controlling the rapid flow of water around him, reminiscent of the Waterbending style from the world of Avatar: The Last Airbender. He wears traditional Water Tribe clothing adapted for male characters, featuring a layer of warm blue, gray, and white fabric, with feather accents or thick materials suitable for cold and icy environments. The clothes must convey warmth as well as agility. The lighting is cool and sharp, typical of the frozen landscape, with the low and gentle sun just above the horizon creating a subtle glow on the ice and snow, as well as a highlight in the water. The background is a vast and cold Water Tribe landscape, with snow-covered mountains, ice formations, and several traditional igloo-like buildings in the distance, under a bright but cold sky. The photography uses the whole body, wide angle, with a slightly low camera angle to emphasize his strong relationship with the element. The facial expression is focused, calm, but firm, reflecting the power of calm water control. The image must have high-resolution photorealistic quality, with cool colors, desaturation, and sharp contrast, capturing the essence of the power of water control in a frozen world.",
    imageUrl: "/images/46.jpeg",
    tags: ["avatar", "anime", "creative"],
  },
  {
    id: "47",
    title: "Surfer on the Beach",
    prompt:
      "Create a cinematic close-up photo of the attached person - a charming, light-skinned, and firm young man in a tight black wetsuit, looking sideways, standing on a sandy beach and holding a yellow surfboard that does not obstruct his body. He confidently looks back, with the strong deep blue ocean waves and foamy white peaks as a hazy backdrop. Natural lighting, high detail, and high-resolution photo.",
    imageUrl: "/images/47.jpeg",
    tags: ["summer", "casual", "nature"],
  },
  {
    id: "48",
    title: "Contemplative Coffee Moment",
    prompt:
      "A cinematic portrait of myself, keeping my exact face unchanged. I am sitting at a wooden table, leaning slightly forward with my right forearm resting on the table. My right hand is relaxed and placed over a dark ceramic mug, fingers long and slightly bent, with a bold silver rectangular ring on my ring finger. My left arm is bent and casually rests on the table. I wear a dark, slightly loose long-sleeve Henley shirt with the top buttons undone, revealing part of my chest and a thin chain.",
    imageUrl: "/images/48.jpeg",
    tags: ["casual", "cinematic"],
  },
  {
    id: "49",
    title: "Gym Biceps Curl",
    prompt:
      "Create a Portrait of a 30-year-old, very muscular, brown-skinned Asian man with glasses, black hair, and a short, neat beard [exactly like the attached photo], doing biceps curl exercises using two 15 kg dumbbells in a dark gym. He is wearing a tight white spandex tank top tucked into his pants, an army necklace (dog tag), and black leggings with a waistband that says Calvin Klein, black All-Star shoes with white calf-length socks.",
    imageUrl: "/images/49.jpeg",
    tags: ["gym", "casual"],
  },
  {
    id: "50",
    title: "Streetwear with Maine Coon",
    prompt:
      "Model in Hyper-realistic 8k Portrait, Model wearing Outfit Black Streetwear, White Sneakers, [Same face as the photo sent], Model sitting on the floor, pose fashion relaxed, with a Beautiful [Maine Coon Cat] on her Shoulder, Model looking at camera], [features fashion serious]. Dark forest background With Sunset, Rays of Sunlight. Cinematic lights. No face or body changes, no distortions, blur, extra objects, watermark or fake lighting.",
    imageUrl: "/images/50.jpeg",
    tags: ["fashion", "casual", "creative"],
  },
  {
    id: "51",
    title: "Ultra Close-up Beard",
    prompt:
      "Use exactly the same face, eyes, beard, lips, and nose for reference. Ultra close-up portrait of a man with a thick black beard and mustache, intense sharp gaze with one eye clearly visible, dramatic shadow details, rugged masculine look, natural skin texture visible, high contrast lighting with soft highlights, minimal background, cinematic moody effect, slightly desaturated tones, focus on facial expression and beard details.",
    imageUrl: "/images/51.jpeg",
    tags: ["monochrome", "creative"],
  },
  {
    id: "52",
    title: "Stone Wall Contemplation",
    prompt:
      "A moody and cinematic, photorealistic fashion editorial shot featuring a man (100% exact face from reference photo). He is captured in a full-body shot, leaning with effortless cool against a grand, textured stone wall. His legs are crossed in a relaxed yet confident stance, while his gaze is directed slightly off to the side with a contemplative, sophisticated expression.",
    imageUrl: "/images/52.jpeg",
    tags: ["urban", "casual", "fashion"],
  },
  {
    id: "53",
    title: "Peaky Blinders Mood",
    prompt:
      "A cinematic portrait of a sharp, calculating man dressed in a vintage three-piece suit, sitting in dim light with a serious and intense expression. His face is half-shadowed, creating a mysterious and dramatic atmosphere that reflects authority, strategy, and power. Dark, moody tones enhance the aura of dominance and introspection.",
    imageUrl: "/images/53.jpeg",
    tags: ["suit", "cinematic", "noir"],
  },
  {
    id: "54",
    title: "Executive Office Night",
    prompt:
      "Generate a hyper-realistic 8K AI Instagram photo (4x5 ratio) of a 183 cm fitness male model leaning confidently on a luxurious boss chair in an executive office. The model’s face must not change at all—keep it exactly as it is in the input photo, with no alterations to features, expression, or skin. The model looks directly into the camera. Outfit: deep brown pinstripe double-breasted blazer with silver buttons, light blue dress shirt, striped navy-brown tie, cream trousers, and pocket square. Background includes floor-to-ceiling windows showing a high-rise city skyline at night with vibrant city lights. Lighting is cinematic, warm, and elite, evoking luxury and power. Absolute strict facial fidelity and realism only, no AI facial changes permitted, luxury editorial quality.",
    imageUrl: "/images/54.jpeg",
    tags: ["suit", "formal", "professional"],
  },
];

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [editablePrompt, setEditablePrompt] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [view, setView] = useState("all");

  const [likedImages, setLikedImages] = useState(() => {
    const savedFavorites = localStorage.getItem("likedImages");
    return savedFavorites ? new Set(JSON.parse(savedFavorites)) : new Set();
  });

  const mainTags = [
    "All",
    "Suit",
    "Casual",
    "Urban",
    "Cinematic",
    "Creative",
    "Monochrome",
    "Avatar",
    "Gym",
    "Summer",
  ];

  const [selectedTag, setSelectedTag] = useState("All");

  useEffect(() => {
    localStorage.setItem(
      "likedImages",
      JSON.stringify(Array.from(likedImages)),
    );
  }, [likedImages]);

  const filteredImages = useMemo(() => {
    let images =
      view === "favorites"
        ? mockImages.filter((image) => likedImages.has(image.id))
        : mockImages;

    if (selectedTag !== "All") {
      images = images.filter((image) =>
        image.tags.includes(selectedTag.toLowerCase()),
      );
    }

    if (searchTerm) {
      images = images.filter(
        (image) =>
          image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          image.prompt.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    return images;
  }, [view, likedImages, selectedTag, searchTerm]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };
  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  const handleImageClick = useCallback((image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
    setIsEditingPrompt(false);
    setEditablePrompt(image.prompt);
  }, []);

  const toggleLike = useCallback(
    (imageId, event) => {
      event.stopPropagation();
      const newLikedImages = new Set(likedImages);
      const isLiked = newLikedImages.has(imageId);
      if (isLiked) {
        newLikedImages.delete(imageId);
        toast.success("Retiré des favoris");
      } else {
        newLikedImages.add(imageId);
        toast.success("Ajouté aux favoris");
      }
      setLikedImages(newLikedImages);
    },
    [likedImages],
  );

  return (
    <div className="main-container min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <div className="flex-grow">
        <ThemeToggle />
        <div className="container mx-auto px-4 py-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="h-8 w-8 text-violet-600" />
              <h1 className="text-5xl font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                AI Prompt Gallery
              </h1>
              <Sparkles className="h-8 w-8 text-blue-600" />
            </div>
            <div className="mt-6">
              <div className="mt-6 text-center max-w-3xl mx-auto">
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                  The ultimate source of inspiration for your AI creations.
                </h2>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  <span className="font-semibold text-violet-600">
                    1. Explore
                  </span>{" "}
                  the gallery.{" "}
                  <span className="font-semibold text-violet-600">
                    2. Choose
                  </span>{" "}
                  a prompt.{" "}
                  <span className="font-semibold text-violet-600">
                    3. Create
                  </span>{" "}
                  your own picture.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-500"></span>
                </span>
                <span className="text-sm text-violet-600 dark:text-violet-400 font-semibold">
                  New inspirations are added regularly!
                </span>
              </div>
            </div>
          </motion.div>

          <div className="my-12"></div>

          <div className="mb-12 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-3xl mx-auto">
            <FilterDropdown
              tags={mainTags}
              selectedTag={selectedTag}
              onTagChange={setSelectedTag}
            />
            <div className="relative w-full sm:w-auto flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder={`Rechercher dans "${selectedTag}"...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full focus:ring-2 focus:ring-violet-500 focus:outline-none transition-shadow"
              />
            </div>
          </div>

          <div className="flex justify-center border-b border-gray-200 dark:border-gray-700 mb-8">
            <button
              onClick={() => setView("all")}
              className={`px-6 py-3 text-sm font-semibold transition-colors duration-200 ${
                view === "all"
                  ? "border-b-2 border-violet-600 text-violet-600"
                  : "text-gray-500 hover:text-violet-500"
              }`}
            >
              All images
            </button>
            <button
              onClick={() => setView("favorites")}
              className={`relative px-6 py-3 text-sm font-semibold transition-colors duration-200 ${
                view === "favorites"
                  ? "border-b-2 border-violet-600 text-violet-600"
                  : "text-gray-500 hover:text-violet-500"
              }`}
            >
              My favorites
              {likedImages.size > 0 && (
                <span className="absolute top-2 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                  {likedImages.size}
                </span>
              )}
            </button>
          </div>

          {filteredImages.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-gray-400 dark:text-gray-500 mb-4">
                {view === "favorites" ? (
                  <Heart className="h-16 w-16 mx-auto" />
                ) : (
                  <Search className="h-16 w-16 mx-auto" />
                )}
              </div>
              <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                {view === "favorites"
                  ? "Aucun favori pour l'instant"
                  : "Aucune image trouvée"}
              </h3>
              <p className="text-gray-500 dark:text-gray-500">
                {view === "favorites"
                  ? "Cliquez sur le cœur d'une image pour l'ajouter."
                  : "Essayez de modifier vos critères de recherche."}
              </p>
            </div>
          ) : (
            <>
              <Masonry
                breakpointCols={{ default: 3, 1024: 2, 640: 1 }}
                className="my-masonry-grid"
                columnClassName="my-masonry-grid_column"
              >
                {filteredImages.map((image) => (
                  <ImageCard
                    key={image.id}
                    image={image}
                    // SUPPRIMÉ: La prop stats n'est plus passée
                    isLiked={likedImages.has(image.id)}
                    onImageClick={handleImageClick}
                    onLikeClick={toggleLike}
                  />
                ))}
              </Masonry>
              <Dialog open={isModalOpen} onOpenChange={closeModal}>
                <DialogContent className="max-w-3xl w-full max-h-[95vh] overflow-y-auto border-0 bg-popover/95 backdrop-blur-md">
                  {selectedImage && (
                    <>
                      <DialogHeader className="text-center pt-4">
                        <DialogTitle className="text-2xl font-bold text-foreground">
                          {selectedImage.title}
                        </DialogTitle>
                        <DialogDescription className="sr-only">
                          Détails de l'image et du prompt associé. Vous pouvez
                          éditer le prompt et l'utiliser sur Gemini.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="px-4 pb-4 space-y-6">
                        <div className="flex items-center justify-center rounded-xl">
                          <ImageWithFallback
                            src={selectedImage.imageUrl}
                            alt={selectedImage.title}
                            className="w-full max-w-full object-contain rounded-lg shadow-lg"
                          />
                        </div>
                        <div className="space-y-6">
                          <div>
                            <div className="bg-muted/50 p-4 rounded-xl border">
                              {isEditingPrompt ? (
                                <textarea
                                  value={editablePrompt}
                                  onChange={(e) =>
                                    setEditablePrompt(e.target.value)
                                  }
                                  className="w-full h-32 bg-transparent text-foreground resize-none focus:outline-none"
                                  autoFocus
                                />
                              ) : (
                                <p className="text-foreground leading-relaxed">
                                  {editablePrompt}
                                </p>
                              )}
                            </div>
                            <div className="mt-4 flex justify-center">
                              {isEditingPrompt ? (
                                <Button
                                  onClick={() =>
                                    setEditablePrompt(selectedImage.prompt)
                                  }
                                  variant="ghost"
                                  size="sm"
                                >
                                  Réinitialiser
                                </Button>
                              ) : (
                                <Button
                                  onClick={() => setIsEditingPrompt(true)}
                                  variant="outline"
                                  size="sm"
                                >
                                  Éditer le prompt
                                </Button>
                              )}
                            </div>
                          </div>

                          <div className="pt-4">
                            <Button
                              onClick={() => {
                                navigator.clipboard.writeText(editablePrompt);
                                window.open(
                                  "https://gemini.google.com/app",
                                  "_blank",
                                );
                                toast.success(
                                  "Prompt copié ! Collez-le maintenant dans Gemini.",
                                );
                                setIsEditingPrompt(false);
                              }}
                              className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white shadow-lg text-base py-6"
                            >
                              <Sparkles className="h-5 w-5 mr-3" />
                              Utiliser ce Prompt sur Gemini
                            </Button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </DialogContent>
              </Dialog>
            </>
          )}
        </div>
      </div>
      <Footer />
      {showScrollTop && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Button
            onClick={scrollToTop}
            size="icon"
            className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg rounded-full w-12 h-12"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        </motion.div>
      )}
      {showScrollTop && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-6 left-6 z-50"
        >
          <Button
            onClick={scrollToBottom}
            size="icon"
            className="bg-gray-700 hover:bg-gray-800 text-white shadow-lg rounded-full w-12 h-12"
          >
            <ArrowDown className="h-5 w-5" />
          </Button>
        </motion.div>
      )}
      <Toaster
        position="bottom-right"
        theme="system"
        toastOptions={{ className: "rounded-xl" }}
      />
    </div>
  );
}
