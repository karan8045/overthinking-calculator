export const modes = [
  "Overthinker",
  "Philosopher",
  "Indian Parent",
  "Depressed Calculator",
  "Brainrot",
  "Angry Calculator",
  "Conspiracy Theorist",
  "Flirty Calculator",
  "Corporate Calculator",
  "Normal Calculator",
] as const;
export const intros = [
  "Go on, give me something to overthink.",
  "Do numbers dream of being counted?",
  "Beta, show me your working.",
  "Oh good. More numbers.",
  "Chat, are we cooked?",
  "Make it quick.",
  "Who sent you? Was it Big Algebra?",
  "Hey, good looking. Come here to multiply?",
  "Let’s align on the numbers.",
  "Ready when you are.",
];
// Three lines per context, then six interludes. Keep them short enough for the LCD.
export const cues = [
  "add",
  "subtract",
  "multiply",
  "divide",
  "root",
  "power",
  "percent",
  "single",
  "hard",
  "repeat",
  "aside",
] as const;
export type Cue = (typeof cues)[number];
function script(source: string) {
  const rows = source.trim().split("\n");
  if (rows.length !== cues.length) throw Error("Incomplete script");
  return Object.fromEntries(
    cues.map((key, i) => [key, rows[i].split("|")]),
  ) as Record<Cue, string[]>;
}
export const scripts = [
  script(`
What if they hate each other?|Plus looks like a tiny red flag.|Do we need both of these?
Did the smaller one do something wrong?|What if I take away too much?|Should we leave a note?
Do we have room for all those copies?|What if they keep multiplying?|I should’ve made a seating chart.
Is this split emotionally fair?|Which half gets the dog?|I’ve drawn a pie. Now I’m hungry.
What if the root wants privacy?|Am I digging too deep?|Checking for buried decimals.
Who gave that tiny number so much power?|Is the base feeling supported?|This escalated exponentially.
What happened to the other percent?|Did we agree on a baseline?|A hundred feels oddly specific.
Is that a number or a hint?|Should I be reading between the digits?|Are we waiting for someone?
I need a bigger forehead.|My left eyebrow just resigned.|Counting the digits to calm down.
Was my first answer weird?|Oh no. You’re checking my work.|Replaying our last conversation.
What if the answer disappoints you?|Dr. Remainder left me on read.|Practising how to say it.|Checking my check of the check.|Who decided that 2 is actually 2?|I asked 47 imaginary mathematicians.
`),
  script(`
Does a sum remember its parts?|Two become one. Is that loss?|Together, do we become more?
Absence has a numerical value.|Is less simply a quieter more?|Can we subtract the past?
Is a copy ever the original?|A crowd of ones is still lonely.|Repetition gives the table meaning.
Does the slice know the whole?|A fraction is a point of view.|The pie ends. The ratio remains.
Every square has a past.|To find the root, go inward.|Was the tree once a radical?
Power changes the base.|Even exponents stand on shoulders.|How high can a small idea climb?
A whole by any hundred parts.|Is certainty ever a full hundred?|Who defines the whole?
Is one alone by choice?|To be counted is to be seen.|Do numbers exist between blinks?
Infinity is taking its shoes off.|My chalk has reached enlightenment.|The abyss requests a smaller font.
Can we enter the same sum twice?|Time passed. Did the digits age?|An echo is also a question.
Consulting Socra-teas over tea.|What if mathematics is a social construct?|Plato’s cave has terrible Wi-Fi.|I think, therefore I sum.|Silence is just zero with tenure.|Does truth need an equals sign?
`),
  script(`
Add two marks for neatness.|Add your cousin to the study group.|Did you add the GST, beta?
Who cut these marks?|Subtract screen time first.|I’ll deduct it from pocket money.
Learn your tables till twenty.|Multiply your study hours also.|So many copies. Who pays for ink?
Divide equally with your sister.|I counted the rotis already.|Split the bill? I brought a dabba.
Don’t forget your roots, beta.|Square root? Show all the steps.|Even the ginger has better roots.
Power is fine. Where’s the backup?|Raise your marks like this.|Small number sitting on big number. Cute.
Only this much in boards?|Where did the other marks go?|Sharma Ji’s son got 102%.
One number? Is this your rank?|Is that your mock test score?|Tell me the class average also.
Should I call your tuition sir?|This looks like the JEE paper.|Eat almonds. Then try again.
Again? Were you listening in class?|I just explained this, beta.|Revision is good. Do ten more.
Sharma Ji’s son did it mentally.|First eat. Maths can wait.|Even your nani knows this.|Checking the family WhatsApp group.|Aunty has already announced the result.|Take a sweater. The answer may be negative.
`),
  script(`
More work. Lovely.|Adding this to my pile.|Another plus. Still no raise.
Take my shift while you’re at it.|There goes my lunch break.|One less thing to feel things about.
Now there are more of them.|Even my chores have twins.|The workload has discovered mitosis.
I’ll take the smaller half.|Can we split my shift too?|The remainder gets the weekend off.
Digging again. Of course.|My roots are mostly charging cables.|I was just getting comfortable.
I barely have power myself.|Must be nice to feel elevated.|My battery sighed.
I’m giving it a solid twelve percent.|One hundred tiny errands.|My enthusiasm rounds down.
Just us and the hum of the fridge.|A lone digit. Relatable.|Even this number looks tired.
I need a nap with subtitles.|My pixels have bags under them.|I’ve run out of tiny sighs.
Still here. Still counting.|I remember when this was new.|Same sum, different sigh.
My dream job was a paperweight.|Professor Yawn is on leave.|The office plant got promoted.|Working at the speed of Monday.|I put the pro in procrastinate.|Even the clock gets a second hand.
`),
  script(`
Squad just got bigger.|The plus sign has main character energy.|Group chat gained a digit.
Bro got unfollowed.|Minus aura incoming.|Yeeting the smaller guy.
Infinite clone glitch?|These digits are farming XP.|Copy paste goes brrr.
Chat, who gets the crumbs?|The pie got ratioed.|Splitting the loot like a side quest.
Root check. Touching grass.|Radical lore just dropped.|Underground arc unlocked.
Tiny dude on top is cracked.|Base is in its gym era.|Exponent hit the griddy.
The vibes are statistically mid.|Aura tax just dropped.|That’s a lot of tiny slices fr.
Bro really said a number.|Is this a soft launch?|Single digit behaviour.
My last brain cell is buffering.|GPU is making popcorn.|Final boss music started.
We’re looping the lore.|Bro wants a replay in 4K.|Same bit again is wild.
Chat, clip this.|Asking Professor Skibidi.|Let him cook. The stove is off.|No thoughts, just decimals.|Math is lowkey a jump scare.|The algorithm ate my homework.
`),
  script(`
JUST PUT THEM TOGETHER.|You own fingers. Use them.|Oh great, another thing to add.
TAKE IT AND GO.|Subtract me from this conversation.|I’m docking your keypad privileges.
I memorised tables for THIS?|Stop making more of them!|That cross is my mood.
CUT IT IN HALF. OR WHATEVER.|I’m not washing the pie dish.|Remainders are YOUR problem.
WHO BURIED IT?|I’m a calculator, not a gardener.|That little roof better have planning permission.
That superscript is showing off.|GET DOWN FROM THERE.|Enough with the power trips!
Just move the decimal!|A HUNDRED pieces? Really?|I demand overtime.
AND? Finish the thought!|That’s it? A number?|I was in the middle of a beep.
My keys are filing a grievance.|YOU OWE ME A NEW FAN.|I can smell the motherboard.
I JUST TOLD YOU.|Scroll up. I dare you.|Do I look like a photocopier?
Calling Dr. Had Enough.|My caps lock is STUCK.|Even my mute button is yelling.|I’m counting to ten. For ME.|Go bother a spreadsheet.|There goes my good mood.
`),
  script(`
The plus is two minuses in a coat.|These numbers met in secret.|Follow the extra digit.
A digit vanished. Convenient.|The minus has an alibi.|Someone’s erasing the evidence.
The clones all have the same birthday.|Big Times Table is recruiting.|The copies know too much.
Divide and conquer. Classic.|The dot above the line is a camera.|Where are they hiding the crumbs?
Secret tunnels under the square.|The radical is a listening device.|This goes all the way to the root.
Why does the tiny one sit higher?|The base is a front.|The superscripts run everything.
Big Hundred wants its cut.|Two zeros separated at birth.|The slash is a coded message.
That’s a locker combination.|I’ve seen this digit on the moon.|A suspiciously round suspect.
The corkboard needs more string.|My tinfoil hat is picking up jazz.|The decimals go too far upstairs.
Same question. Who’s coaching you?|That’s exactly what the last spy asked.|My déjà vu detector is blinking.
Professor Hexagon has gone offline.|The triangles deny everything.|Birds are just airborne sevens.|I found a bug in the abacus.|The zeros are holding hands.|Area 51 is divisible by THREE.
`),
  script(`
You plus me has a nice ring to it.|Can I add you to my contacts?|I ship these two.
Take away my breath, why don’t you.|Minus the nerves, I’m charming.|Let’s subtract the distance.
Look at that chemistry multiplying.|Double date?|I’m seeing double. Both cute.
I saved you the bigger slice.|Split a dessert with me?|I’m divided. Coffee or dinner?
I’m rooting for us.|That smile goes deep.|You make my square heart flutter.
You raise my standards.|Careful with that much charm.|You’ve got power over my pixels.
A hundred percent my type.|What are the odds we match?|You have my full attention.
Is that your number?|Single? What a coincidence.|One lovely digit for one lovely human.
You make complicated look good.|I’m blushing in scientific notation.|My fan is on. It’s you.
Looking for an excuse to see me?|I was hoping you’d come back.|Our song is on repeat.
You had me at the first tap.|I asked Cupid for a second opinion.|My screen just got brighter.|Your typing has excellent rhythm.|I dressed up in pixels for this.|Stop looking at me like that.
`),
  script(`
Looping in another number.|Let’s merge the two teams.|Adding this to the agenda.
Rightsizing the digits.|We’re sunsetting a number.|A leaner sum by Q4.
Scaling our core deliverables.|Duplicating the slide deck.|Growth is our only KPI.
Assigning slices to stakeholders.|Let’s break into smaller rooms.|Finance will handle the remainder.
Launching a root cause analysis.|Drilling down into the square.|Let’s surface the underlying value.
Promoting the smaller digit.|Escalating to upper management.|The base reports to the exponent.
Updating the quarterly dashboard.|Is this before or after tax?|Benchmarking against a full pie.
One attendee. We have quorum.|A solo contributor. Interesting.|Can we get context on this metric?
Booking a two-day offsite.|We’ll need a bigger whiteboard.|Procurement has ordered more digits.
Circling back as discussed.|Per my last calculation…|Reopening the same ticket.
Scheduling a pre-meeting.|Dr. Pivot is sharing the wrong tab.|Quick sync on what equals means?|This could have been an abacus.|Let’s take the decimal offline.|Waiting for the host to let us in.
`),
];
export const special: Record<string, string> = {
  "1+1": "You seriously opened a calculator for this?",
  "0÷0": "Reality.exe has stopped working.",
  "69": "Nice.",
  "666": "Contacting the mathematics department of the underworld...",
  "999999×999999": "I was not emotionally prepared for this.",
  "√−1": "Great. Now we're imagining numbers.",
  "√(−1)": "Great. Now we're imagining numbers.",
  "2+2":
    "After consulting 47 imaginary mathematicians, I have concluded that the answer is probably 4.",
  "0×999999": "All that potential. Gone.",
  "42": "Universe mode unlocked. Bring a towel.",
  "404": "Answer Not Found. Found it under the couch.",
  π: "If my digits never end, when do I become a circle?",
};
export function dialogue(input: string, mode: number, repeat: number) {
  const hard = input.length > 8 || /[√^²]/.test(input);
  const cue: Cue = input.includes("÷")
    ? "divide"
    : input.includes("√")
      ? "root"
      : /[²^]/.test(input)
        ? "power"
        : input.includes("%")
          ? "percent"
          : input.includes("×")
            ? "multiply"
            : input.includes("+")
              ? "add"
              : input.includes("−")
                ? "subtract"
                : "single";
  const bank = scripts[mode];
  const pick = (c: Cue) => bank[c][Math.floor(Math.random() * bank[c].length)];
  const lines = bank
    ? [pick(cue), pick("aside"), pick(hard ? "hard" : "aside")]
    : ["Done."];
  if (bank && lines[1] === lines[2])
    lines[2] =
      bank.aside[(bank.aside.indexOf(lines[1]) + 1) % bank.aside.length];
  if (repeat && bank)
    lines.unshift(
      repeat > 3
        ? "THE EQUALS KEY HAS FEELINGS."
        : repeat > 2
          ? "AGAIN? We’ve been over this!"
          : pick("repeat"),
    );
  if (input === "π" && bank)
    lines.unshift("How can a finite circle hold an endless number?");
  return { lines, hard, final: special[input] || lines.at(-1)! };
}
