// Teks Hear: 90–100 kata, 3–5 kata diganti di audio.
// {{tampil|diucapkan}} — kata pengganti sengaja beda bunyi, tetapi tetap masuk akal di kalimat.

export type HearLevel = "A1" | "A2" | "B1";

export type HearText = {
  id: string;
  title: string;
  level: HearLevel;
  text: string;
};

// Orisinil, bukan kutipan pihak ketiga dan tidak memakai teks Say.
export const HEAR_TEXTS: HearText[] = [
  {
    id: "shoes",
    title: "My New Shoes",
    level: "A1",
    text: "Yesterday I went to the shoe shop with my mother. I needed a pair of {{black|white}} shoes for school. The shop was busy, so we waited near the {{window|door}} for a long time. A friendly woman helped us find my size and showed us many colors. I tried on three pairs and walked around the room. The last pair was {{soft|cheap}} and very comfortable. My mother paid at the {{counter|gate}}, and I carried the box home. At home, I put the box beside my bed and looked at the shoes again. I cannot wait to wear them on {{Monday|Sunday}}.",
  },
  {
    id: "key",
    title: "The Lost Key",
    level: "A1",
    text: "This morning I could not find my house key. I looked under the {{table|bed}} and behind the sofa. I checked every pocket of my {{jacket|shirt}} twice. I checked my desk, my shoes, and the floor near the door. My brother helped me search the kitchen. We opened all the {{drawers|boxes}} and moved the chairs. I was late for school, so I felt {{nervous|hungry}}. Then my mother found the key in her bag. I had left it there last night. I laughed and put it in my pocket. Now I always {{check|clean}} my bag before I go out.",
  },
  {
    id: "rabbit",
    title: "My Pet Rabbit",
    level: "A1",
    text: "I have a small rabbit named Snow. She is {{white|brown}} and very soft. Every morning I give her fresh {{carrots|apples}} and clean water. I keep her food in a small bowl under the sink. She lives in a wooden house near the {{garden|garage}}. When I come home from school, I open the door and let her run. She jumps around the yard and eats the grass. My little sister likes to {{hold|wash}} her, but Snow is shy. At night, the rabbit sleeps beside my {{bed|desk}}. She is quiet, and I love her very much.",
  },
  {
    id: "dentist",
    title: "At the Dentist",
    level: "A1",
    text: "Last week I had a pain in my tooth, so my father took me to the dentist. The waiting room was {{quiet|empty}} and had old magazines on a small table. A nurse called my name and showed me a {{chair|room}}. The dentist looked at my teeth and asked me to open my {{mouth|eyes}}. I was afraid, but he spoke slowly and kindly. He cleaned my teeth and gave me a new {{brush|towel}}. On the way home, my father bought me some {{juice|bread}}. I thanked him and promised to brush every morning and every night. My tooth felt better that night.",
  },
  {
    id: "football",
    title: "A Football Match",
    level: "A1",
    text: "On Saturday, my friends and I played football in the park. We made two {{teams|groups}} and chose our captain. The sun was bright, and the other team played very well. The grass was {{wet|dry}}, so the ball moved fast. I ran after it and kicked it toward the goal. My friend Ali fell down, but he was not {{hurt|tired}}. He stood up and kept playing. Our team scored two goals in the first half. In the end, we were both {{happy|hungry}} and hot. We drank water and walked home together. I hope we play again next {{week|month}}.",
  },
  {
    id: "grandfather",
    title: "Lunch with Grandfather",
    level: "A1",
    text: "Every Sunday, I have lunch with my grandfather. He lives in a small house near the {{river|lake}}. He cooks rice, fish, and {{vegetables|potatoes}} for us. His kitchen smells warm and sweet. After lunch, we sit on the {{porch|roof}} and drink tea. He tells me stories about his childhood and his old job at the {{station|factory}}. I laugh at his funny stories and ask many questions. When the sun goes down, I help him wash the {{plates|cups}}. He always gives me a big hug before I leave. Then I say goodbye and walk home. I always look forward to Sunday.",
  },
  {
    id: "library",
    title: "The School Library",
    level: "A1",
    text: "Our school has a small library at the end of the hall. It is {{warm|bright}} and quiet inside. There are many books about animals, travel, and science. The librarian, Mrs. Ana, helps us find what we {{need|like}}. Every Friday, my class goes there for one hour. I usually choose a {{comic|story}} book and read at a table. My friend Dita draws pictures in her {{notebook|folder}}. We must be silent and keep the room {{tidy|clean}}. At the end, we put our books back on the shelf and say thank you. I love that room.",
  },
  {
    id: "museum",
    title: "A Visit to the Museum",
    level: "A2",
    text: "Last weekend, my class visited the city museum. We traveled by {{bus|train}} and arrived at nine. The building was huge, with tall {{windows|doors}} and a wide staircase. A guide showed us old pots, paintings, and {{tools|toys}} from long ago. I liked the room about ancient ships best. We were not allowed to touch anything, but we could take {{photos|notes}} with our phones. The guide told us a funny story about the first visitors. At noon, we ate lunch in the museum {{garden|kitchen}}. Before we left, I bought a small book for my brother. It was a tiring but interesting day.",
  },
  {
    id: "flat",
    title: "Moving to a New Flat",
    level: "A2",
    text: "Last month, my family moved to a new flat on the third floor. We packed everything into big {{boxes|bags}} and carried them down the stairs. The old flat was small, so we had too much {{furniture|food}}. My father rented a van and drove slowly across the city. The new flat has a bright {{kitchen|bedroom}} and a small balcony. I chose the room near the {{window|stairs}} because I like the morning light. We spent two days cleaning and putting things away. Now our home feels {{quiet|empty}} but comfortable. I already like this street.",
  },
  {
    id: "printer",
    title: "The Office Printer",
    level: "A2",
    text: "On Monday morning, the printer in our office stopped {{working|printing}} again. Everyone needed papers for a big {{meeting|event}} at ten. My colleague Rina tried to fix it, but the machine only made a strange {{noise|smell}}. We opened the back and found a small piece of paper inside. After we removed it, the printer started to move slowly. It printed twelve pages and then stopped again. I called the {{technician|manager}}, who said he would come after lunch. We used the printer on the second floor instead. Next week, we will buy a {{new|cheaper}} one.",
  },
  {
    id: "play",
    title: "The School Play",
    level: "A2",
    text: "Our school will perform a play next Friday evening. The story is about a brave girl who travels across the {{sea|desert}} to find her brother. I have a small part as a {{teacher|farmer}} in the second scene. We practice every afternoon in the school {{hall|garden}}. Our teacher helps us speak clearly and move on the stage. Yesterday I forgot my lines, but my friends {{laughed|clapped}} kindly. I felt embarrassed for a moment, then tried again. My mother is making my {{costume|dinner}} from an old blue curtain. I am nervous, but I really want to do well.",
  },
  {
    id: "zoo",
    title: "A Day at the Zoo",
    level: "A2",
    text: "Last holiday, my cousins and I visited the zoo. We bought {{tickets|snacks}} at the gate and entered early. The first animals we saw were tall {{giraffes|elephants}} eating leaves. A worker told us they come from Africa. We walked past the monkeys and watched them jump between the {{trees|rocks}}. My cousin took many pictures with his {{camera|phone}}. At noon, we sat near the lake and ate our lunch. The sun was very {{hot|cold}}, so we drank a lot of water. Before going home, we saw the sleeping lions. It was a wonderful day.",
  },
  {
    id: "umbrella",
    title: "The Missing Umbrella",
    level: "A2",
    text: "It rained heavily on Tuesday, so I took my black umbrella to work. I left it near the door when I entered the {{office|bank}}. After work, the rain had stopped, and I walked home without it. The next morning, I could not find it anywhere. I asked the security guard, but he had not {{seen|heard}} it. I checked the lost box near the {{stairs|lift}} and found three old umbrellas, but none was mine. A woman from the second floor brought it to me. She had {{borrowed|hidden}} it during the rain. She apologized and offered to buy me a {{coffee|sandwich}}.",
  },
  {
    id: "interview",
    title: "The Job Interview",
    level: "A2",
    text: "Yesterday I had my first job interview at a small {{hotel|shop}} in the city center. I wore a clean shirt and arrived thirty minutes early. The manager asked me about my {{studies|hobbies}} and my previous work. I told him I had helped at my uncle's shop for two years. He asked why I wanted the {{job|money}} and how I solved problems. I answered slowly and tried to smile. Then he showed me the {{kitchen|office}} where I would work. He said he would call me on Friday. I walked out feeling {{proud|angry}} and tired. I hope I get the position.",
  },
  {
    id: "sleep",
    title: "Why We Sleep",
    level: "B1",
    text: "Sleep is not wasted time. While we rest, the brain sorts the day's {{memories|messages}} and repairs the body. People who sleep badly often forget things and lose {{patience|weight}}. Most adults need seven to nine hours each night. A regular bedtime helps more than a long weekend lie-in. Bright {{screens|lights}} before bed make it harder to fall asleep. Try keeping your phone in another {{room|drawer}} and reading instead. Small changes can improve your {{mood|speed}} within a week. If you still feel tired, ask a doctor for advice. Think of sleep as part of your work, not a reward.",
  },
  {
    id: "fashion",
    title: "The Cost of Fast Fashion",
    level: "B1",
    text: "Cheap clothes are easy to buy, but their real cost is high. Factories often use {{water|coal}} and chemicals to make them quickly. Many shirts are worn a few times and then thrown away. This {{waste|noise}} fills landfills and harms the environment. Some workers also work very {{long|few}} hours. The fashion industry grows faster than we can reuse its products. Changing clothes more often would help. Buy fewer pieces, choose {{stronger|cheaper}} materials, and repair small holes. A jacket can last many {{years|weeks}} if you care for it. Style should not cost the earth.",
  },
  {
    id: "cars",
    title: "A City Without Cars",
    level: "B1",
    text: "Some cities are trying to remove private cars from their centers. The idea sounds {{strange|simple}} at first, but it has clear benefits. Streets become quieter and safer for children. People walk more and {{breathe|enjoy}} cleaner air. Shops often earn more because visitors stay longer. Of course, change is not easy. Delivery drivers, older people, and parents need other {{options|reasons}}. Good public transport and bike lanes must come first. The goal is not to ban cars forever, but to make {{walking|talking}} the easiest choice. A calmer city may also be a {{happier|busier}} one.",
  },
  {
    id: "shelter",
    title: "Volunteering at a Shelter",
    level: "B1",
    text: "Last winter, I started volunteering at a shelter for homeless people. I go there every {{Saturday|Thursday}} evening for three hours. My tasks are simple: serve food, clean tables, and talk to guests. At first I felt {{nervous|bored}}, because I did not know what to say. Soon I learned that a warm greeting matters more than perfect {{words|clothes}}. Many guests have difficult stories and have lost their {{homes|families}}. Some are trying to find work again. The volunteers are friendly, and the {{atmosphere|building}} feels calm. I always leave feeling useful and grateful.",
  },
  {
    id: "multitasking",
    title: "The Trouble with Multitasking",
    level: "B1",
    text: "Doing several things at once feels productive, but it rarely is. When you switch between {{tasks|hobbies}}, your brain needs time to settle again. Each switch costs a little {{focus|money}} and creates more mistakes. Students who study while checking messages remember less. Drivers who use a phone react more {{slowly|quickly}} to danger. The fix is not a new app but a simple rule. Choose one piece of work and give it your full {{attention|energy}} for twenty minutes. Then take a short break. You will finish faster and feel less {{tired|proud}} at the end of the day.",
  },
  {
    id: "small-talk",
    title: "Small Talk at Work",
    level: "B1",
    text: "Small talk fills the quiet moments at work, and many people dislike it. Yet these short chats build trust between {{colleagues|strangers}} and make asking for help easier. You do not need clever {{topics|jokes}}; the weather or the weekend is enough. Asking a simple question works better than talking about {{yourself|money}} all the time. Listen to the answer and remember one detail. Next time, ask about it again. Keep the chat short and natural, especially when someone seems {{busy|angry}}. Small talk is not a waste of time. It is the {{start|end}} of better teamwork.",
  },
];
