
// ضع هنا محتوى الرسالة
const loveLetter = [
    "اسراء ...",
    "أنا جوايا كلام كتير أوي، وإنتِ لازم تسمعيه قبل ما أقوله.",
    "أنا قعدت في صراع مع نفسي فترة طويلة، بفكر أقولك ولا مش أقولك، بس قررت أقولك.",
    "من يوم ما عرفتك يا إسراء، وأنا حسيت إن في حاجة حلوة ظهرت في حياتي.",
    "من يوم ما عرفتك وأنا بحب أسمعلك وبحب أتكلم معاكي.",
    "إنتِ إنسانة جميلة جدًا، إنسانة والله بجد مهما أقعد أتكلم عنك عمري ما هعرف أوفيكي حقك.",
    "جمالك مش في شكلك بس، إنتِ من أكتر الناس اللي قلبهم أبيض ونضيف من جواهم.",
    "إنسانة جوهرها صعب تلاقيه في أي حد في الزمن ده، إنسانة نادرة.",
    "وقت ما كان بيمر عليا وقت صعب، كنتِ إنتِ الواحدة اللي بلاقيها جنبي.",
    "وقتك معايا كان بيفرق معايا جدًا، ومش قدرت ولا عمري هقدر أوفيكي حق ده.",
    "دايمًا كنتِ بتكوني بر الأمان ليا وقت زعلي.",
    "ودايمًا بشوفك فرحتي وقت فرحتي، ودايمًا بشوفك السبب فيها.",
    "وقت ضعفي بشوفك قوتي.",
    "وقت يأسي بتكوني أملي.",
    "وقت خنقتي بتكوني هوايا.",
    "وقت وحدتي بتكوني ونيستي.",
    "ووقت خوفي بتكوني أماني.",
    "لو حياتي هتكون رواية، إنتِ هتكوني الحاجة الحلوة اللي فيها.",
    "ولو فيها أي حاجة حلوة تانية، فإنتِ السبب فيها.",
    "أنا بقول الكلام ده علشان ما يفوتش الأوان وما ألحقش أقولك.",
    "إنتِ أجمل إنسانة أنا شوفتها في حياتي، وطول عمرك هتفضلي الوحيدة في عيني.",
    "أنا ما كنتش عايز أقولك الكلام ده أول ما حسيته، وقررت ما أقولوش علشان أولًا ما تتشتتيش في دراستك.",
    "حبيت أكون بعيد عنك علشان المشاكل اللي ممكن تحصل ليكي بسببي.",
    "بس أنا دايمًا بالي مشغول بيكي، وقلبي معاكي، وبدعيلك في كل صلاة.",
    "دي الحاجة الوحيدة اللي أقدر أعملها من غير ما أكون سبب في أي مشكلة ليكي.",
    "كل ما توحشيني أقول لنفسي: لأ، إنت كده بتعمل الصح، ليا وليها.",
    "خوفت أكون سبب مشكلة ليكي.",
    "وعشان كده فكرت أعبرلك عن كل ده بطريقتي، وبالطريقة اللي تكوني بيها في أمان ومن غير ما تحصل ليكي أي مشكلة بسببي.",
    "أنا بحبك، وبحبك من زمان جدًا يا إسراء.",
    "بس خوفي كان مانعني إني أقولك.",
    "وجودك جنبي كان مصبرني على إني أعترفلك.",
    "لكن بعد ما بعدتي عرفت قد إيه وجودك فارق معايا.",
    "كنت خايف أخسرك، وخايف تبعدي عني.",
    "مش عارف الكلام ده في وقته ولا متأخر، بس يكفيني إنك تكوني بخير.",
    "المهم إني بحبك، وهفضل أحبك لآخر يوم في عمري. ❤️"
];
const secretQuestion = "تاريخ ميلادي ؟";
const secretAnswer = "22/11/2007";

function unlockLetter() {
  const answer = document.getElementById("password").value
    .trim().toLowerCase();

  if (answer !== secretAnswer.toLowerCase()) {
    document.getElementById("error").textContent =
      "Try again ♡";
    return;
  }

  document.getElementById("intro").classList.add("hidden");
  document.getElementById("letter").classList.remove("hidden");

  let line = 0;

  function showNext() {
    
let line = 0;
let char = 0;

const typingSpeed = 60; // سرعة ظهور الحروف بالمللي ثانية
const lineDelay = 1200; // الانتظار بين كل فقرة

function showNext() {
  if (line >= loveLetter.length) return;

  const p = document.createElement("p");
  document.getElementById("letterText").appendChild(p);

  function typeCharacter() {
    if (char < loveLetter[line].length) {
      p.textContent += loveLetter[line][char];
      char++;
      setTimeout(typeCharacter, typingSpeed);
    } else {
      line++;
      char = 0;
      setTimeout(showNext, lineDelay);
    }
  }

  typeCharacter();
}

showNext();

  }

  showNext();
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "float-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

setInterval(createHeart, 650);
