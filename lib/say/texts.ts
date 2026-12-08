export type SayLevel = "A1" | "A2" | "B1";

export type SayText = {
  id: string;
  title: string;
  level: SayLevel;
  text: string;
};

// Orisinil, 46–50 kata per teks. Tidak memakai kutipan pihak ketiga.
export const SAY_TEXTS: SayText[] = [
  {
    id: "morning",
    title: "My Morning",
    level: "A1",
    text: "I wake up at six in the morning. First I open the window and drink a glass of water. Then I wash my face and get dressed. I eat bread and eggs for breakfast. After that I walk to work. I like quiet mornings because they help me feel calm.",
  },
  {
    id: "cat",
    title: "The Cat by the Door",
    level: "A1",
    text: "A small black cat sits by our door every day. She has green eyes and soft fur. In the morning she waits for my mother, because my mother gives her milk. The cat is shy, but she lets me touch her head. We call her Night.",
  },
  {
    id: "rain",
    title: "Rainy Day",
    level: "A1",
    text: "It is raining today. The sky is gray, and the streets are wet. I stay at home and make tea. My little brother draws pictures at the table. We listen to the rain on the roof. Later, when the sun comes back, we will go outside.",
  },
  {
    id: "bicycle",
    title: "My Brother's Bicycle",
    level: "A1",
    text: "My brother has a red bicycle. He rides it to school every day. On Saturday, he lets me try it in the park. At first I am afraid to fall, so I go slowly. Now I can ride fast and turn well. I want a bicycle too.",
  },
  {
    id: "market",
    title: "At the Market",
    level: "A1",
    text: "Every Sunday my father goes to the market. He buys fresh fruit, vegetables, and fish. I go with him because I like the noise and the colors. The sellers call out their prices. My father always asks for a lower price. Then we go home and cook lunch together.",
  },
  {
    id: "friend",
    title: "A New Friend",
    level: "A1",
    text: "I meet a new girl in my English class. Her name is Lina. We sit together and share our books. She laughs a lot and tells funny stories. After class, we buy juice and talk about our families. I think she will be a good friend.",
  },
  {
    id: "tree",
    title: "The Old Tree",
    level: "A1",
    text: "An old tree stands in the middle of our garden. Its branches are wide, and birds build nests there. In summer, we sit under it and drink cold water. My grandfather says the tree is older than our house. He wants to keep it safe for many years.",
  },
  {
    id: "work",
    title: "Getting Ready for Work",
    level: "A1",
    text: "I work in a small shop in the city. I leave home at seven and take the bus. The ride takes about twenty minutes. At work, I help customers find what they need. I like my job because I meet many different people every day. I go home at five.",
  },
  {
    id: "rice",
    title: "Cooking Rice",
    level: "A1",
    text: "Rice is the most common food at home. My mother washes it three times, then puts it in a pot with water. She cooks it for twenty minutes. When it is ready, the steam smells sweet. We eat rice with eggs, vegetables, or chicken. Everyone in my family loves it.",
  },
  {
    id: "birthday",
    title: "My Birthday",
    level: "A1",
    text: "My birthday is in March. This year my friends came to my house in the evening. We ate cake and played music. My mother made my favorite food, and my father took many photos. I got a book and a blue shirt. I felt very happy and forgot the time.",
  },
  {
    id: "beach",
    title: "A Trip to the Beach",
    level: "A2",
    text: "Last month, my family went to the beach. We left early and arrived before breakfast. The water was cold, but I swam for an hour. My sister built a small house from sand. In the afternoon, we ate fish near the sea. We came home tired and happy.",
  },
  {
    id: "cook",
    title: "Learning to Cook",
    level: "A2",
    text: "I want to cook, but I am not good at it. Last week my aunt taught me to make noodles. We cut the carrots and onions. She told me to wait until the water boiled. The food was not perfect, but it tasted good. I will try again next week.",
  },
  {
    id: "bus",
    title: "The Bus Ride",
    level: "A2",
    text: "I take the bus every Monday. The bus is often full, so I stand near the door. I watch the buildings and the people outside. Some passengers sleep, and some read. The trip takes about forty minutes. I use the time to listen to music and think about my week.",
  },
  {
    id: "balcony",
    title: "A Quiet Evening",
    level: "A2",
    text: "After dinner, I like to sit on the balcony. The city is quieter at night. I bring a cup of tea and look at the lights below. Sometimes a neighbor plays soft music. I do not check my phone during this time. I rest and let my mind slow down.",
  },
  {
    id: "walk",
    title: "Why I Walk",
    level: "A2",
    text: "I walk to the office three times a week. It takes thirty minutes, but I do not mind. Walking helps me wake up. I pass a small park where children play. On rainy days I take the bus. Still, I prefer to walk because it keeps me healthy.",
  },
  {
    id: "phone",
    title: "The New Phone",
    level: "A2",
    text: "My old phone stopped working last week, so I bought a new one. It is smaller and faster. I moved my photos and contacts in an hour. The camera is much better, and the battery lasts all day. I am happy, but I should use it less.",
  },
  {
    id: "letter",
    title: "A Letter from Home",
    level: "A2",
    text: "I got a letter from my grandmother. She does not use email, so she writes by hand. Her letters are long and full of stories about the village. She asked about my studies and told me to eat well. I will write back on Sunday and send her a photo.",
  },
  {
    id: "village",
    title: "The Village Under the Hill",
    level: "A2",
    text: "My grandparents live in a village under a green hill. There is one road, a small school, and a river where children swim. Most people work in the fields. Life is simple, but it is not always easy. When I visit, I sleep early and wake with the sun.",
  },
  {
    id: "bakery",
    title: "The Small Bakery",
    level: "A2",
    text: "Near my house there is a small bakery. Every morning the owner opens the door at five and the smell of bread fills the street. People stop for warm bread on their way to work. I often buy one and eat it. The owner knows me and always smiles warmly.",
  },
  {
    id: "mountain",
    title: "A Weekend in the Mountains",
    level: "A2",
    text: "On the weekend, my friends and I drove to the mountains. We left at four in the morning and arrived at dawn. The air was cold and clean. We walked for hours, took photos, and ate lunch near a waterfall. We came back late, but we were glad we went.",
  },
  {
    id: "trees",
    title: "Why Cities Need Trees",
    level: "B1",
    text: "Trees do more than make a city look beautiful. They cool the streets, clean the air, and give shade. Their roots also help the ground hold water when it rains. Without trees, cities become hotter. Planting trees is one of the simplest ways to improve life in a city.",
  },
  {
    id: "reading",
    title: "The Habit of Reading",
    level: "B1",
    text: "Reading for twenty minutes a day can change how you think. It improves vocabulary, sharpens attention, and teaches patience. The hardest part is starting, so keep a book near your bed. You do not need to finish a chapter every day. A few pages are enough, if you keep returning.",
  },
  {
    id: "kindness",
    title: "A Small Act of Kindness",
    level: "B1",
    text: "On my way home, I saw an old man drop his bag. Apples rolled across the road, and cars had to stop. I ran over and helped him collect them. He thanked me again, and his smile stayed with me. Such a small moment can change a whole day.",
  },
  {
    id: "mistakes",
    title: "Learning From Mistakes",
    level: "B1",
    text: "Nobody likes to be wrong, but mistakes are useful. They show us where our understanding is weak. When you make the same mistake twice, stop and ask why. Write the reason, then try again. People who improve are not the ones who never fail, but the ones who pay attention.",
  },
  {
    id: "train",
    title: "The Night Train",
    level: "B1",
    text: "The night train left the station on time. I sat by the window and watched the lights of the city disappear. A woman nearby read a thick book. The driver said we would arrive before sunrise. I closed my eyes but could not sleep, so I listened to the wheels.",
  },
  {
    id: "memory",
    title: "Food and Memory",
    level: "B1",
    text: "Certain smells can bring back the past like a photograph. For me, the smell of ginger tea reminds me of rainy afternoons at my grandmother's house. She never measured anything, yet her food was right. Now, when I cook the same dish, I hear her voice and feel less alone.",
  },
  {
    id: "boredom",
    title: "The Value of Boredom",
    level: "B1",
    text: "Many people fill every quiet moment with a screen. Yet boredom is not an enemy. When nothing distracts you, the mind starts to wander and connect ideas. Our best thoughts arrive while walking, waiting, or staring out of a window. Give yourself a few empty minutes and see what happens.",
  },
  {
    id: "remote",
    title: "Working From Home",
    level: "B1",
    text: "Working from home sounds simple but needs discipline. With no office door to close, the line between work and rest becomes thin. I set hours and keep my desk away from the bedroom. I take walks between tasks. These rules help me finish my work and still enjoy a quiet evening.",
  },
  {
    id: "wallet",
    title: "The Lost Wallet",
    level: "B1",
    text: "I found a wallet on the bus. It held money, a bank card, and a photograph. I gave it to the driver, who took my number. Later, the owner called to thank me. She said the photograph mattered more than the money. I was glad I did not keep it.",
  },
  {
    id: "question",
    title: "A Better Question",
    level: "B1",
    text: "We ask children what they want to be. The question assumes one answer and one path. A better question might be what problems they want to solve. That leaves room for change, curiosity, and work. It also reminds us that a career is a way to help, not a title.",
  },
];

/** Estimasi detik membaca (≈ 2,2 kata per detik). */
export function estimateSeconds(text: string) {
  const words = text.trim().split(/\s+/).length;
  return Math.round(words / 2.2);
}
