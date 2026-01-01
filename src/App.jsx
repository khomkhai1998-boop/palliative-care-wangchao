import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  Phone,
  MessageSquare,
  ClipboardList,
  Heart,
  Languages,
  Plus,
  Minus,
  Info,
  Printer,
  ShieldCheck,
  Upload,
  Calendar,
  Users,
  BookOpen,
  Search,
  Sun,
  Moon,
  Bot,
  Hospital,
  FileText,
  Download,
} from "lucide-react";

// *** StackBlitz-ready version ***
// - TailwindCSS via CDN (add this to index.html <head>):
//   <script src="https://cdn.tailwindcss.com"></script>
// - Install icons: in Terminal run `npm i lucide-react`
// - This is an education prototype; replace placeholders with real hospital services

const Section = ({ id, title, icon: Icon, children }) => (
  <section id={id} className="scroll-mt-24">
    <div className="flex items-center gap-3 mb-4">
      {Icon && <Icon className="w-6 h-6" aria-hidden="true" />}
      <h2 className="text-xl sm:text-2xl font-semibold">{title}</h2>
    </div>
    <div className="bg-white/70 dark:bg-neutral-900/60 backdrop-blur rounded-2xl p-4 sm:p-6 shadow-sm border border-neutral-200/70 dark:border-neutral-800">
      {children}
    </div>
  </section>
);

const Badge = ({ children, tone = "neutral" }) => {
  const tones = {
    neutral:
      "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200",
    green: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    red: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    amber: "bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100",
    purple:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
};

const Toggle = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-2 select-none cursor-pointer">
    <span className="text-sm text-neutral-600 dark:text-neutral-300">
      {label}
    </span>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-12 h-7 rounded-full p-1 transition ${
        checked ? "bg-blue-600" : "bg-neutral-300 dark:bg-neutral-700"
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full bg-white shadow transform transition ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  </label>
);

const STEPS = [
  {
    key: "prep",
    title: "1) เตรียมตัวและวางแผน",
    items: [
      "ยืนยันความต้องการการรักษา/ไม่ฟื้นคืนชีพ และผู้ตัดสินใจแทน",
      "ระบุสถานที่ดูแลที่ต้องการ (บ้าน/โรงพยาบาล)",
      "บันทึกประวัติแพ้ยาและยาที่ใช้อยู่ทั้งหมด",
      "วางแผนการติดต่อทีมดูแล (พยาบาล/แพทย์/นักสังคมฯ/จิตวิญญาณ)",
      "เตรียมอุปกรณ์ดูแลที่บ้าน: เตียง, ที่ดูดเสมหะ, ออกซิเจน (ถ้าจำเป็น)",
    ],
  },
  {
    key: "home",
    title: "2) การดูแลที่บ้านประจำวัน",
    items: [
      "ประเมินอาการทุกวัน: ปวด หายใจลำบาก คลื่นไส้ ซึม สับสน",
      "การให้ยาอย่างปลอดภัยตามแผนการรักษา: เวลา ขนาดยา ทางให้ยา",
      "การป้องกันแผลกดทับ: เปลี่ยนท่า ทุก 2 ชั่วโมง ดูแลผิวหนังให้ชุ่มชื้น ที่นอน เสื้อผ้าให้เรียบตึง",
      "การให้อาหารและการดื่มน้ำควรให้ตามสภาพร่างกายผู้ป่วยและเน้นความสุขสบาย ไม่อืดแน่นท้อง",
    ],
  },
  {
    key: "mind",
    title: "3) แนวทางการดูแลจิตใจ",
    items: [
      "ให้กำลังใจ, อยู่เคียงข้างผู้ป่วย",
      "ให้รับฟังผู้ป่วยโดยไม่ตัดสิน เปิดโอกาสให้ระบายความรู้สึก",
      "ให้ผู้ป่วยได้ทำสิ่งที่อยากทำหรือบอกลาอย่างสงบ",
      "ให้ครอบครัวมีช่วงเวลาอยู่ร่วมกัน",
    ],
    redFlags: [
      "ความทุกข์สูงมากจนรบกวนการดูแล",
      "เสี่ยงทำร้ายตนเอง/ผู้อื่น",
      "ความขัดแย้งรุนแรงในครอบครัว",
    ],
    ctaText: "ติดต่อทีมทันที",
  },
  {
    key: "near",
    title: "4) ช่วงใกล้จากไป",
    items: [
      "สังเกตสัญญาณ: ซึมมากขึ้น หายใจช้าหรือไม่สม่ำเสมอ มือเท้าเย็น",
      "ดูแลความสบาย: ยาลดปวด/หอบ ดูแลช่องปาก ลดเสียงรบกวน",
      "ครอบครัว: แจ้งคนสำคัญ เตรียมพิธีกรรมทางศาสนา",
    ],
    redFlags: [
      "หายใจลำบากมาก",
      "ปวดรุนแรงไม่ทุเลาตามแผน",
      "กระสับกระส่ายมาก/ชัก",
    ],
    ctaText: "ติดต่อทีมทันที",
  },
  {
    key: "after",
    title: "5) หลังจากเสียชีวิต",
    items: [
      "จัดการร่างกายตามแนวทางศาสนาและครอบครัว",
      "แจ้งการมรณะกับหน่วยงานที่เกี่ยวข้อง เช่น เทศบาล, ผู้นำชุมชน, องค์การบริหารส่วนตำบล",
    ],
  },
];

const SYMPTOMS = [
  {
    key: "pain",
    title: "ปวด (Pain)",
    color: "border-rose-300",
    image: "/new_pain.jpg",
    do: [
      "ให้ยาตามแผนการรักษา (เช่น กินยามอร์ฟีน ขนาดตามแพทย์สั่ง)",
      "ประเมินระดับความปวดโดยใช้แบบบันทึกคะแนน 0-10 ตามภาพด้านบน",
      "ประคบอุ่น/เย็นและการนวดสัมผัสเบาๆ จะช่วยลดความเครียดของผู้ป่วยได้",
      "สอนให้ผู้ป่วยใช้เทคนิคผ่อนคลาย ทำสมาธิ",
      "อยู่เป็นเพื่อนผู้ป่วย",
    ],
    avoid: ["ไม่ปรับยาหรือลดขนาดยาเองโดยไม่ปรึกษาแพทย์"],
    call: [
      "ถ้าคะแนนความปวดมากกว่า 7 คะแนน ต่อเนื่องแม้ขณะให้ยา",
      "เมื่อมีอาการข้างเคียงของยารุนแรง เช่น  ง่วงมาก, ปลุกตื่นยากหรือปลุกไม่ตื่น, หายใจช้าลง",
    ],
  },
  {
    key: "dyspnea",
    title: "หายใจลำบาก (Dyspnea)",
    color: "border-cyan-300",
    do: [
      "จัดท่านอนศีรษะสูงหรือนั่งพิงพนักเตียง หรือนั่งโน้มตัวมาข้างหน้าเล็กน้อย โดยมีหมอนหรือโต๊ะรองรับ",
      "สอนวิธีการหายใจเข้า - ออกยาวๆ",
      "ดูแลให้ยาตามแผนการรักษา",
      "ใช้พัดลมหรือพัดบริเวณใบหน้า",
    ],
    avoid: ["งดกิจกรรม หรือ การเคลื่อนไหวที่ทำให้เหนื่อย"],
    call: ["หอบมากขึ้นทันที", "ริมฝีปากเขียว", "มีเสียงครืดคราดมากร่วมกับซึม"],
  },
  {
    key: "hygiene",
    title: "การทำความสะอาดร่างกาย (Body Hygiene)",
    color: "border-lime-400",
    do: [
      "ทำความสะอาดช่องปากและฟันก่อนและหลังรับประทานอาหาร โดยอาจแปรงฟันหรือใช้ผ้าสะอาด/สำลีชุบน้ำเช็ดฟันและลิ้น",
      "เช็ดตัวอาบน้ำให้ เช้า–เย็น ดูแลผิวหนังให้สะอาดและใช้ครีมทาผิวหนังบริเวณที่แห้ง",
      "ทำความสะอาดบริเวณอวัยวะสืบพันธุ์และทวารหนักหลังการขับถ่ายทุกครั้ง",
    ],
    avoid: [
      "ไม่ใช้น้ำยาหรือสบู่ที่มีฤทธิ์แรงเกินไปซึ่งอาจระคายเคืองผิวหนัง",
      "หลีกเลี่ยงการขัดแรงโดยเฉพาะบริเวณผิวหนังบาง",
    ],
    call: ["หากพบผื่น คัน แผล หรือผิวหนังอักเสบควรแจ้งพยาบาลทันที"],
  },
  {
    key: "pressure",
    title: "การป้องกันการเกิดแผลกดทับ (Pressure Injury  Prevention)",
    color: "border-amber-500",
    do: [
      "พลิกตะแคงตัวทุก 2 ชั่วโมง เพื่อเปลี่ยนจุดรับน้ำหนัก",
      "ดูแลที่นอนและผ้าปูที่นอนให้สะอาด แห้ง และเรียบตึงอยู่เสมอ",
      "ใช้ที่นอนที่ถ่ายเทอากาศ เช่น ที่นอนลมหรือที่นอนเจล",
      "การยกหรือเคลื่อนย้ายควรมีผ้ารองยก และใช้การยก ",
      "ดูแลผิวหนังให้มีความชุ่มชื้น ไม่แห้งหรือเปียกเกินไป",
    ],
    avoid: [
      "ไม่ปล่อยให้ผู้ป่วยนอนท่าเดิมนานเกิน 2 ชั่วโมง",
      "ไม่ควรเคลื่อนย้ายผู้ป่วยโดยวิธีการลาก",
    ],
    call: [
      "หากพบผิวหนังมีรอยแดง ถลอก หรือมีแผล ควรปรึกษาทีมดูแล",
      "หากมีแผลเปิดหรือมีน้ำเหลืองซึม ควรติดต่อทีมแพทย์ทันที",
    ],
  },
  {
    key: "delirium",
    title: "สับสน/เพ้อ (Delirium)",
    color: "border-amber-300",
    do: [
      "พูดคุยเสียงนุ่มนวล เปิดไฟสลัวให้เห็นเวลา/สถานที่",
      "ลดสิ่งกระตุ้นและจัดสิ่งแวดล้อมคุ้นเคย",
    ],
    avoid: ["ไม่ผูกมัดผู้ป่วย"],
    call: ["ก้าวร้าว/กระสับกระส่ายมาก", "ซึมลงเร็ว"],
  },
  {
    key: "secretions",
    title: "เสมหะ/เสียงครืดคราด (Secretions)",
    color: "border-indigo-300",
    do: [
      "จัดท่านอนศีรษะสูง หรือ นอนตะแคง",
      "ดูแลทำความสะอาดในช่องปาก",
      "เคาะปอด",
      "กระตุ้นให้ผู้ป่วนไอและบ้วนเสมหะทิ้ง",
      "จิบน้ำอุ่นบ่อยๆ",
    ],
    avoid: ["ไม่จัดท่านอนราบหรือศีรษะต่ำ"],
    call: ["กรณีมีเสมหะมาก โทรหาทีมเพื่อปรึกษาการใช้เครื่องดูดเสมหะ"],
  },
  {
    key: "nausea",
    title: "คลื่นไส้/อาเจียน",
    color: "border-emerald-300",
    do: [
      "ให้รับประทานอาหารอ่อนย่อยง่าย เช่น ข้าวต้ม โจ๊กที่อุ่นๆ",
      "แนะนำจิบน้ำผลไม้หรือน้ำอุ่น",
      "ดูแลให้ยาตามแผนการรักษา",
    ],
    avoid: ["ไม่ควรจัดอาหารที่มีกลิ่นแรง อาหารทอด อาหารมัน"],
    call: ["กรณีอาเจียนมากโทรปรึกษาทีม", "อาเจียนเป็นเลือด"],
  },
  {
    key: "end_of_life",
    title: "การให้อาหารทางสายยางทางจมูก (Nasogastric tube feeding)",
    color: "border-fuchsia-600",
    do: [
      "จัดท่านอนศีรษะสูงกึ่งนั่งกึ่งนอน",
      "ใช้ sringe หัวโตสำหรับให้อาหาร ดูดเช็คอาหารของมื้อก่อนหน้านี้ก่อน",
      "ถ้าไม่มีอาหารเหลือค้าง สามารถให้อาหารตามคำสั่งของแพทย์",
      "จัดให้ผู้ป่วยนอนท่าศีรษะสูงหลังให้อาหารนาน 30-60 นาที",
    ],
    avoid: [
      "กรณีที่ 1 ดูดเช็คอาหารมื้อก่อนหน้า ถ้าดูดเป็นอาหารเหลวที่เคยให้มื้อก่อนหน้า ปริมาณไม่เกิน 30 ml ให้ดูดอาหารเหลวนั้นออกมาทิ้งให้หมด จากนั้นให้ลดปริมาณอาหารมื้อนั้นลง หรือเลื่อนเวลาให้อาหารออกไป",
      "กรณีที่ 2 ดูดเป็นอาหารเหลวปริมาณตั้งแต่ 50 ml ให้ดันอาหารกลับเข้าสายยาง แล้วงดให้อาหารมื้อนั้น",
    ],
    call: [
      "ดูดเช็คอาหารเหลวและมีอาหารเหลวเป็นสีแดง,ดำ,น้ำตาลออกมาในสายยาง และงดให้อาหารมื้อนั้น รีบโทรหาทีมหรือ นำส่งโรงพยาบาลทันที",
    ],
  },
  {
    key: "end_of_life",
    title: "อาการก่อนเสียชีวิต (End of Life)",
    color: "border-gray-400",
    do: [
      "สังเกตการหายใจช้าลงหรือหายใจเป็นจังหวะไม่สม่ำเสมอ",
      "ดูแลให้ผู้ป่วยอยู่ในท่าที่สบายและสงบ",
      "พูดคุยปลอบโยน ไม่กระตุ้นผู้ป่วยมากเกินไป",
      "ให้ครอบครัวอยู่ใกล้ชิดผู้ป่วย",
    ],
    avoid: [
      "ไม่ควรทำการฟื้นคืนชีพ",
      "ไม่ควรพลิกตัวหรือดูดเสมหะบ่อยเกินไป",
      "หลีกเลี่ยงการให้สารน้ำหรืออาหารทางสายยางหากไม่จำเป็น",
    ],
    call: ["หากผู้ป่วยมีอาการทุกข์ทรมานมาก"],
  },
];

const FAQ_PAIRS = [
  {
    q: "ควรให้ยาแก้ปวดเมื่อไร?",
    a: "ให้ตามเวลาที่กำหนดสม่ำเสมอ ไม่ต้องรอให้ปวดมาก และสามารถให้ยาเสริม (rescue) ได้ตามแผนของแพทย์เมื่อปวดพุ่งขึ้น",
  },
  {
    q: "ช่วงใกล้เสียชีวิตมีสัญญาณอะไร",
    a: "หลับมากขึ้น กินได้น้อย ชีพจรเบา หายใจไม่สม่ำเสมอ มือเท้าเย็น ปัสสาวะน้อยลง และอาจมีเสียงหายใจครืดคราด",
  },
  {
    q: "มีเสมหะมากทำอย่างไร",
    a: "จัดท่าตะแคง ดูแลปากให้ชุ่ม เปิดพัดลมเบาๆ และปรึกษาทีมดูแลเรื่องยาลดเสมหะ ถ้าหอบมากให้ติดต่อพยาบาลทันที",
  },
  {
    q: "ทำอย่างไรกับความเศร้าและความเครียด",
    a: "พูดคุยเปิดใจ ขอการสนับสนุนจากทีมสหวิชาชีพ นักจิตวิทยา/นักสังคมสงเคราะห์ เข้าร่วมกลุ่มผู้ดูแล และพักผ่อนให้เพียงพอ",
  },
  {
    q: "ติดต่อพยาบาลอย่างไร",
    a: "ใช้ปุ่ม 'ติดต่อทีมโรงพยาบาล' เพื่อโทร นัดหมายวิดีโอ หรือฝากข้อความพร้อมไฟล์/รูปภาพ (ปลอดภัย)",
  },
];

const languages = {
  th: {
    appTitle: "การให้คำแนะนำการดูแลผู้ป่วยระยะสุดท้ายที่บ้านสำหรับผู้ดูแลหลัก",
    start: "เริ่มต้น",
    caregiverMode: "โหมดผู้ดูแล",
    proMode: "โหมดบุคลากร",
    searchPlaceholder: "ค้นหาหัวข้อ เช่น ปวด, หอบ, DNR...",
    quickLinks: "ลัดไปยัง",
    checklist: "เช็กลิสต์การดูแล",
    symptoms: "อาการและวิธีดูแล",
    contactTeam: "ติดต่อทีมโรงพยาบาล",
    knowledge: "คลังความรู้",
    faqAI: "ถามผู้ช่วย AI",
    resources: "ทรัพยากรและบริการ",
    privacy: "ความเป็นส่วนตัวและความปลอดภัย",
  },
  en: {
    appTitle: "Palliative Care Caregiver Portal",
    start: "Get started",
    caregiverMode: "Caregiver mode",
    proMode: "Clinician mode",
    searchPlaceholder: "Search topics e.g., pain, dyspnea, DNR...",
    quickLinks: "Jump to",
    checklist: "Care checklist",
    symptoms: "Symptoms & management",
    carePlan: "Personalized care plan",
    contactTeam: "Contact hospital team",
    knowledge: "Knowledge base",
    faqAI: "Ask AI",
    resources: "Resources & services",
    privacy: "Privacy & safety",
  },
};

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch (e) {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
}

const AccessibleButton = ({ children, className = "", ...props }) => (
  <button
    type="button"
    className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium shadow-sm border border-neutral-200 dark:border-neutral-800 hover:shadow transition ${className}`}
    {...props}
  >
    {children}
  </button>
);

const AIWidget = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "สวัสดีครับ ฉันคือผู้ช่วย AI สำหรับผู้ดูแล ถามมาได้เลยครับ",
    },
  ]);
  const [input, setInput] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.scrollTo(0, ref.current.scrollHeight);
  }, [messages]);

  function getAnswer(q) {
    const text = q.toLowerCase().trim();

    const randomReply = (options) =>
      options[Math.floor(Math.random() * options.length)];

    if (/ปวดแผล|ปวด|เจ็บ|pain/i.test(text)) {
      return (
        "• ประเมินระดับปวด 0–10\n" +
        "• หากมากกว่า 7 ให้ติดต่อทีมดูแลเพื่อปรับยา\n" +
        "• จัดท่าทางสบายขึ้น\n" +
        "• ประคบอุ่นหรือสัมผัสให้กำลังใจแบบอ่อนโยน"
      );
    }
    if (/หอบ|แน่นหน้าอก|dyspnea|หายใจเหนื่อย/i.test(text)) {
      return (
        "• ให้นั่งพิงหรือกึ่งนั่ง\n" +
        "• เปิดพัดลมเบา ๆ ช่วยลดความรู้สึกอึดอัด\n" +
        "• จัดสิ่งแวดล้อมให้โล่ง อากาศถ่ายเท\n" +
        "• วางหมอนรองแขนเล็กน้อยช่วยให้หายใจสะดวก\n" +
        "• หากริมฝีปากเขียวหรือเหนื่อยมาก โทรหาทีมแพทย์ทันที"
      );
    }

    if (/เสมหะ|ครืดคราด|กรน/i.test(text)) {
      return (
        "• จัดท่านอนตะแคงเพื่อช่วยให้ทางเดินหายใจโล่งขึ้น\n" +
        "• เปิดพัดลมเบา ๆ ให้สบาย\n" +
        "• เช็ดริมฝีปากให้ชุ่มชื้น\n" +
        "• หลีกเลี่ยงการดูดเสมหะหากผู้ป่วยไม่อึดอัด"
      );
    }

    if (/คลื่นไส้|อาเจียน/i.test(text)) {
      return (
        "• ให้จิบน้ำหรือเกลือแร่ทีละน้อย\n" +
        "• เลี่ยงอาหารมัน กลิ่นแรง\n" +
        "• เปิดหน้าต่างให้อากาศถ่ายเท\n" +
        "• จัดให้นั่งพิงหลังอาเจียน อย่านอนราบ"
      );
    }
    if (/ปากแห้ง|ลิ้นแห้ง|ริมฝีปากแตก/i.test(text)) {
      return (
        "• ใช้ผ้าชุบน้ำเช็ดริมฝีปาก หรือทาวาสลีนบาง ๆ\n" +
        "• ให้จิบน้ำบ่อย ๆ ทีละน้อย\n" +
        "• หลีกเลี่ยงลมแอร์แรง"
      );
    }

    if (/คัน|ผิวแห้ง|ผื่น/i.test(text)) {
      return (
        "• ทาโลชั่นเพิ่มความชุ่มชื้นวันละ 2 ครั้ง\n" +
        "• อาบน้ำด้วยน้ำอุณหภูมิห้อง\n" +
        "• ใส่เสื้อผ้านุ่ม ไม่ระคายผิว"
      );
    }

    if (/มือเย็น|เท้าเย็น|หนาว|สั่น/i.test(text)) {
      return (
        "• ห่มผ้าเพิ่มความอบอุ่น\n" +
        "• สัมผัสมือให้ความอุ่นใจ\n" +
        "• เป็นอาการปกติในผู้ป่วยระยะท้าย"
      );
    }

    if (/ซึม|ไม่พูด|ไม่ตอบสนอง/i.test(text)) {
      return (
        "เป็นช่วงสุดท้ายของชีวิต\n" +
        "• พูดคุยเบา ๆ ข้างหู\n" +
        "• บอกให้นึกถึงสิ่งดี ๆ ที่เขารัก\n" +
        "• จับมือเบา ๆ ให้รู้ว่ามีคนอยู่ใกล้"
      );
    }

    if (/กลัว|กังวล|หมดกำลังใจ|ไม่อยากอยู่/i.test(text)) {
      return (
        "• รับฟังอย่างไม่ตัดสิน\n" +
        "• พูดปลอบด้วยน้ำเสียงอ่อนโยน\n" +
        "• ย้ำว่ามีคนอยู่ข้าง ๆ ไม่ได้ลำพัง"
      );
    }
    if (/เศร้า|ร้องไห้|เสียใจ/i.test(text)) {
      return (
        "• ให้เวลาระบายความรู้สึก\n" +
        "• อยู่ข้าง ๆ เงียบ ๆ อย่างปลอดภัย\n" +
        "• สัมผัสมือเบา ๆ ช่วยให้ใจนิ่งขึ้น"
      );
    }
    if (/คิดถึงบ้าน|อยากกลับบ้าน/i.test(text)) {
      return (
        "• ถ้าร่างกายพร้อม สามารถวางแผนกลับบ้านได้\n" +
        "• พูดคุยเรื่องบ้านและครอบครัวช่วยให้ใจสงบ"
      );
    }

    if (/ญาติร้องไห้|ครอบครัวเครียด|คนดูแลเหนื่อย/i.test(text)) {
      return (
        "• หาเวลาพักระหว่างกัน\n" +
        "• แบ่งหน้าที่ดูแล\n" +
        "• อย่าลืมดูแลใจของผู้ดูแลเองด้วย"
      );
    }
    if (/เสียชีวิต|จากไป|ดูแลศพ/i.test(text)) {
      return (
        "• วางร่างให้นิ่ง\n" +
        "• ปิดตาผู้เสียชีวิตเบา ๆ\n" +
        "• ติดต่อทีมแพทย์\n" +
        "• จัดพิธีกรรมตามประเพณี"
      );
    }

    if (/dnr|ไม่ใส่ท่อ|ไม่ปั๊มหัวใจ/i.test(text)) {
      return (
        "• ยึดตามเจตจำนงของผู้ป่วย\n" +
        "• ดูแลเพื่อความสุขสบายเป็นหลัก\n" +
        "• พูดคุยให้ครอบครัวเข้าใจตรงกัน"
      );
    }
    if (/ท้องเสีย|ถ่ายเหลว/i.test(text)) {
      return (
        "• ให้ดื่มเกลือแร่เพื่อป้องกันขาดน้ำ\n" +
        "• เลี่ยงอาหารมันและนม\n" +
        "• หากถ่ายบ่อยหรือมีไข้ แจ้งทีมดูแล"
      );
    }

    if (/ไข้|ตัวร้อน/i.test(text)) {
      return (
        "• เช็ดตัวด้วยน้ำธรรมดาหรือน้ำอุ่น\n" +
        "• ดื่มน้ำมาก ๆ\n" +
        "• ถ้าไข้สูงเกิน 24 ชม. ควรแจ้งแพทย์"
      );
    }

    if (/เวียนหัว|มึน|ปวดหัว/i.test(text)) {
      return (
        "• ให้พักในที่สงบ\n" +
        "• หลีกเลี่ยงแสงจ้าและเสียงดัง\n" +
        "• ถ้าอาการมากขึ้นควรแจ้งแพทย์"
      );
    }

    if (/บวม|เท้าบวม|ขาบวม/i.test(text)) {
      return "• ยกขาสูงเวลานอนหรือพัก\n" + "• แจ้งแพทย์หากบวมมากขึ้น";
    }

    if (/กลืนไม่ได้|กินน้ำไม่ได้|สำลัก/i.test(text)) {
      return (
        "• ให้จิบน้ำบ่อยๆ ทีละน้อยๆ\n" +
        "• หลีกเลี่ยงป้อนน้ำตอนสำลัก\n" +
        "• ใช้ผ้าชุบน้ำเช็ดปากแทน"
      );
    }

    if (/พูดไม่ได้|เสียงแหบ|หมดเสียง/i.test(text)) {
      return (
        "• ใช้วิธีสื่อสารอื่น เช่น เขียน พยักหน้า หรือบีบมือ\n" +
        "• อย่าฝืนพูด ให้พักเสียง"
      );
    }

    if (/น้ำมูก|คัดจมูก|จาม/i.test(text)) {
      return (
        "• ใช้ผ้านุ่มๆเช็ดจมูกเบา ๆ\n" +
        "• ล้างจมูกด้วยน้ำเกลือ\n" +
        "• ดื่มน้ำอุ่นจะช่วยลดการคัดจมูก"
      );
    }

    if (/ความดันต่ำ|หน้ามืด|วิงเวียน/i.test(text)) {
      return (
        "• ให้พักในท่านอนราบ\n" +
        "• ดื่มน้ำมากขึ้น\n" +
        "• หากหน้ามืดบ่อยให้แจ้งทีมดูแล"
      );
    }

    if (/เบาหวาน|น้ำตาล|glucose/i.test(text)) {
      return (
        "• ทานยาและอาหารตามแผน\n" +
        "• ตรวจน้ำตาลสม่ำเสมอ\n" +
        "• ดูแลเท้าให้สะอาด"
      );
    }

    if (/ชามือ|ชาเท้า/i.test(text)) {
      return (
        "• อาจเกิดจากยา ให้ขยับเบา ๆ\n" + "• หากชาเพิ่มขึ้น ให้แจ้งทีมดูแล"
      );
    }

    if (/นอนไม่หลับ|หลับยาก/i.test(text)) {
      return (
        "• เปิดไฟสลัวก่อนนอน\n" +
        "• จัดห้องให้สงบ\n" +
        "• พูดคุยเบา ๆ ช่วยให้ใจผ่อนคลาย"
      );
    }

    if (/เพ้อ|พูดไม่รู้เรื่อง|หลงลืม/i.test(text)) {
      return (
        "• พูดด้วยน้ำเสียงนุ่ม\n" +
        "• ลดเสียงดังและสิ่งรบกวน\n" +
        "• อยู่ใกล้ ๆ เพื่อให้รู้สึกปลอดภัย"
      );
    }

    if (/ปวดหลัง|ปวดเอว|ปวดกระดูก/i.test(text)) {
      return (
        "• จัดท่านอนให้สบาย\n" +
        "• ใช้หมอนรองหลัง\n" +
        "• ปรึกษาทีมดูแลหากปวดมาก"
      );
    }

    if (/ผิวลอก|หนังลอก/i.test(text)) {
      return "• ทาโลชั่นบำรุงผิว\n• หลีกเลี่ยงสบู่แรง";
    }
    if (/ปัสสาวะ|ฉี่|ไม่ออก/i.test(text)) {
      return "• แจ้งแพทย์หากปัสสาวะน้อย แสบ หรือสีเข้ม";
    }

    if (/เหนื่อย|อ่อนเพลีย/i.test(text)) {
      return "• ให้พักผ่อนมากขึ้น\n• พูดให้กำลังใจ";
    }

    if (/ขอบคุณ|กำลังใจ|ทีมแพทย์|ทีมผู้ดูแล/i.test(text)) {
      return "ขอบคุณครับ ❤️ เราทุกคนอยู่ข้าง ๆ กับคุณ";
    }

    if (/ซีด|เลือดออก|ไอเป็นเลือด/i.test(text)) {
      return "• ให้นอนตะแคง\n• รีบแจ้งแพทย์ทันที";
    }

    if (/ฝัน|หลอน|สับสน/i.test(text)) {
      return "• พูดปลอบใจเบา ๆ\n• จัดให้ห้องสงบ";
    }

    if (/ท้องผูก|ไม่ถ่าย/i.test(text)) {
      return (
        "• ให้ยาระบายตามแผน\n" +
        "• ดื่มน้ำเพิ่ม\n" +
        "• ถ้าไม่ถ่าย 3 วันควรสวนอุจจาระ"
      );
    }

    if (/กระสับกระส่าย|ประสาทหลอน/i.test(text)) {
      return (
        "• ดูแลใกล้ชิด ป้องกันตกเตียง\n" +
        "• พูดด้วยเสียงสงบ\n" +
        "• ทำให้ห้องคุ้นเคยและปลอดภัย"
      );
    }

    if (/หายใจช้าลง|เฮือก|หายใจทางปาก/i.test(text)) {
      return (
        "• เป็นสัญญาณระยะท้ายของชีวิต\n" +
        "• อยู่ใกล้ ๆ ให้สงบ\n" +
        "• พูดถึงสิ่งดี ๆ ที่เขารัก"
      );
    }

    if (/อ่อนแรง|ง่วงซึม|สติสัมปชัญญะลดลง/i.test(text)) {
      return (
        "• จัดให้นอนในท่าที่สบาย โดยยกศีรษะสูงเล็กน้อย \n" +
        "• พลิกตัวทุก 6–8 ชั่วโมง\n" +
        "• กอดสัมผัสให้ความอบอุ่น\n" +
        "• พูดคุยสม่ำเสมอ ไม่ปล่อยให้อยู่ลำพัง"
      );
    }

    if (/ไม่กิน|กินน้อย|ไม่อยากอาหาร|ดื่มน้ำน้อย/i.test(text)) {
      return (
        "• ป้อนช้า ๆ ทีละน้อยในท่านั่ง\n" +
        "• ไม่จำเป็นต้องให้น้ำเกลือเสมอไป\n" +
        "• ไม่ยัดเยียดอาหารหากผู้ป่วยไม่ต้องการ"
      );
    }
    if (/ท้องอืดแน่น|ท้องบวม|ท้องโต/i.test(text)) {
      return (
        "• จัดท่านอนศีรษะสูง\n" +
        "• ให้รับประทานอาหารอ่อนย่อยง่ายครั้งละน้อย \n" +
        "• หลีกเลี่ยงอาหารทอด เนื้อสัตว์"
      );
    }

    if (/แผลกดทับ|ทำแผล|น้ำเหลือง/i.test(text)) {
      return (
        "• ทำแผลวันละครั้งด้วยน้ำเกลือสะอาด\n" + "• ใช้ผ้าปิดแผลที่ไม่ระคายผิว"
      );
    }
    return (
      <span>
        ขออภัย คำถามนี้เฉพาะเจาะจงกว่าที่ผู้ช่วยออฟไลน์ตอบได้ 🙏
        <br />
        หากต้องการข้อมูล ติดต่อทีมดูแลแบบประคับประคอง หรือChatGPT{" "}
        <a
          href="https://chat.openai.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 underline hover:text-blue-300"
        >
          ChatGPT คลิก
        </a>
      </span>
    );
  }

  const send = () => {
    if (!input.trim()) return;
    const user = { role: "user", text: input.trim() };
    const bot = { role: "assistant", text: getAnswer(input.trim()) };
    setMessages((m) => [...m, user, bot]);
    setInput("");
  };

  return (
    <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
      <div
        ref={ref}
        className="h-64 overflow-y-auto p-3 bg-neutral-50 dark:bg-neutral-900/60"
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`mb-2 flex ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm whitespace-pre-line ${
                m.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 p-2 border-t border-neutral-200 dark:border-neutral-800">
        <input
          aria-label="พิมพ์คำถาม"
          className="flex-1 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-2 text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="พิมพ์คำถาม เช่น ดูแลอาการปวดอย่างไร"
        />
        <AccessibleButton
          onClick={send}
          className="bg-blue-600 text-white border-blue-700 hover:brightness-110"
        >
          <Bot className="w-4 h-4" /> ส่ง
        </AccessibleButton>
      </div>
      <div className="p-2 text-[11px] text-neutral-500 max-h-[110px] overflow-y-auto border-t border-neutral-200 mt-1 bg-neutral-50 rounded-md leading-tight">
        * ผู้ช่วยออฟไลน์เพื่อการให้ความรู้ ไม่แทนคำแนะนำทางการแพทย์แบบเฉพาะราย *
        <br />
        * คำถามแนะนำเพื่อถามผู้ช่วย AI *<br />
        <span className="text-[10px] text-neutral-400 leading-tight">
          🩸 <strong>อาการทางกาย:</strong> ปวด, หายใจ, คัน, ผิวแห้ง, ผื่น,
          แน่นหน้าอก, เสมหะ, คลื่นไส้, อาเจียน, ปากแห้ง, มือเท้าเย็น, หนาว, ไข้,
          เวียนหัว, บวม, กลืนไม่ได้, สำลัก, เสียงแหบ, คัดจมูก, ความดันต่ำ,
          เบาหวาน, ชา, ปวดกระดูก, ผิวลอก, ปัสสาวะ, ท้องผูก, ทำแผลกดทับ
          <br />
          🧠 <strong>อารมณ์และพฤติกรรม:</strong> ซึม, กลัว, กังวล, เศร้า,
          ร้องไห้, สับสน, กระสับกระส่าย, ประสาทหลอน, เพ้อ, หลงลืม, นอนไม่หลับ,
          เหนื่อย, ง่วงซึม
          <br />
          ❤️ <strong>ผู้ดูแลและครอบครัว:</strong> ญาติร้องไห้, เครียด,
          คนดูแลเหนื่อย, คิดถึงบ้าน, อยากกลับบ้าน, ขอบคุณ, ให้กำลังใจ, บอกลา
          <br />
          🕊 <strong>ระยะท้ายและคำแนะนำทั่วไป:</strong> เสียชีวิต, ดูแลศพ,
          ไม่ใส่ท่อ, ไม่ปั๊มหัวใจ, คำแนะนำ, หายใจเฮือกสุดท้าย, หายใจทางปาก,
          อ่อนแรง, ไม่กิน, กินน้อย, ดื่มน้ำน้อย
        </span>
      </div>
    </div>
  );
};

const KnowledgeSearch = () => {
  const [query, setQuery] = useState("");
  const docs = useMemo(
    () => [
      {
        id: 1,
        title: "แนวทางให้ยาแก้ปวดระดับขั้น",
        tags: ["ยาแก้ปวด", "opioid"],
        summary: "หลักการใช้ยาแก้ปวดตามขั้นบันไดของ WHO",
        link: "https://drive.google.com/drive/folders/1AKvNUZDZ4jUprRZ6phclWR_orIgVsDd8?usp=share_link", //
      },
      {
        id: 2,
        title: "การดูแลผู้ป่วยติดเตียง",
        tags: ["ติดเตียง", "comfort"],
        summary: "การทำความสะอาดและการจัดท่าการรับประทาน การพลิกตะแคงตัว",
        link: "https://www.rama.mahidol.ac.th/ramacme/sites/default/files/public/Family%20Doctor-01.pdf?fbclid=IwAR3fov5kWqWO6uKZ3ieZQy8C0rq_N8Z4JtVaarsbNWl80-bZrxwD-1MhyHQ", //
      },
      {
        id: 3,
        title: "สมุดเบาใจ/วิธีเขียนสมุดเบาใจ",
        tags: ["เบาใจ", "Living Will"],
        summary: "ขั้นตอนเอกสาร",
        link: "https://peacefuldeath.co/wp-content/uploads/2022/10/%E0%B8%AA%E0%B8%A1%E0%B8%B8%E0%B8%94%E0%B9%80%E0%B8%9A%E0%B8%B2%E0%B9%83%E0%B8%88-ver7.pdf", //
      },
      {
        id: 4,
        title: "วิดีโอวิธีเขียนสมุดเบาใจ",
        tags: ["เบาใจ", "Living Will"],
        summary: "วิดีโอวิธีการเขียนสมุดเบาใจ",
        link: "https://www.youtube.com/watch?v=ZQPmWS6-9wU", //
      },
      {
        id: 5,
        title: "วิธีการใช้ Syringe Driver",
        tags: ["Syringe Driver"],
        summary: "วิดีโอสาธิตการใช้",
        link: "https://drive.google.com/file/d/1erWfXo6LCSIltxq6RtAxVPbt6HsmPJQh/view?usp=share_link", //
      },
    ],
    []
  );
  const results = useMemo(() => {
    const q = query.toLowerCase();
    return docs.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.tags.join(" ").toLowerCase().includes(q)
    );
  }, [query, docs]);

  return (
    <div>
      <div></div>
      <ul className="space-y-2">
        {results.map((r) => (
          <li
            key={r.id}
            className="p-3 rounded-xl border border-neutral-200 hover:shadow-sm transition"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-medium">{r.title}</h4>
              <a
                href={r.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
              >
                📖 เปิดอ่าน
              </a>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">
              {r.summary}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

const CarePlanBuilder = ({ onPrint }) => {
  const [plan, setPlan] = useLocalStorage("carePlan", {
    patientName: "",
    hospitalNumber: "",
    allergies: "",
    preferredPlace: "บ้าน",
    religion: "",
    rituals: "",
    dnr: false,
    decisionMaker: "",
    contacts: "",
    notes: "",
  });

  const update = (k, v) => setPlan({ ...plan, [k]: v });
  return (
    <div className="space-y-4">
      <style>{`
        .input { @apply rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-2 text-sm w-full; }
      `}</style>
    </div>
  );
};

const ContactCard = () => (
  <div className="grid md:grid-cols-3 gap-4">
    {/* โทรในเวลาทำการ */}
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
      <h4 className="font-medium mb-2 flex items-center gap-2">
        <Phone className="w-4 h-4" /> ติดต่อทีมดูแลห้องเปี่ยมสุข (08.30–16.30 น.)
      </h4>
      <p className="text-sm text-neutral-600 dark:text-neutral-300">
        084-495-2072
      </p>
      <a
        href="tel:0844952072"
        className="mt-3 inline-flex items-center justify-center gap-2 w-full rounded-xl px-4 py-2 bg-green-600 text-white font-medium"
      >
        โทร
      </a>
    </div>

    {/* โทรนอกเวลาทำการ */}
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
      <h4 className="font-medium mb-2 flex items-center gap-2">
        <Phone className="w-4 h-4" /> โรงพยาบาล (นอกเวลาทำการ)
      </h4>
      <p className="text-sm text-neutral-600 dark:text-neutral-300">
        เบอร์กลางโรงพยาบาล 24 ชั่วโมง โทร.1669
      </p>
      <a
        href="tel:1669"
        className="mt-3 inline-flex items-center justify-center gap-2 w-full rounded-xl px-4 py-2 bg-green-600 text-white font-medium"
      >
        โทร
      </a>
    </div>

    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
      <h4 className="font-medium mb-2 flex items-center gap-2">
        <Calendar className="w-4 h-4" /> นัดหมายวิดีโอ
      </h4>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-3">
        เลือกช่วงเวลาสะดวก ส่งลิงก์เข้าห้องที่ปลอดภัย
      </p>
      <a
        href="https://forms.gle/x3xS1Z3hRqjVydJ4A"
        target="_blank"
        rel="noopener"
        className="inline-flex items-center justify-center gap-2 w-full rounded-xl px-4 py-2 bg-blue-600 text-white"
      >
        <Calendar className="w-4 h-4" /> จองเวลา
      </a>
    </div>
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
      <h4 className="font-medium mb-2 flex items-center gap-2">
        <MessageSquare className="w-4 h-4" /> ส่งข้อความ/ไฟล์
      </h4>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-3">
        ส่งคำถาม รูปอาการ หรือไฟล์เอกสาร{" "}
      </p>
      <a
        href="https://forms.gle/nB4YCYuZFL1zWCdKA"
        className="inline-flex items-center justify-center gap-2 w-full rounded-xl px-4 py-2 bg-neutral-100 dark:bg-neutral-800"
      >
        <Upload className="w-4 h-4" /> เขียนข้อความ
      </a>
    </div>
  </div>
);

const SymptomCard = ({ s }) => (
  <div
    className={`rounded-2xl border ${s.color} p-4 bg-white/60 dark:bg-neutral-900/60`}
  >
    <h4 className="font-semibold mb-2">{s.title}</h4>
    <div className="grid sm:grid-cols-3 gap-3 text-sm">
      <div>
        <div className="font-medium mb-1">ควรทำ</div>
        <ul className="list-disc pl-5 space-y-1">
          {s.do.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </div>
      <div>
        <div className="font-medium mb-1">หลีกเลี่ยง</div>
        <ul className="list-disc pl-5 space-y-1">
          {s.avoid.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </div>
      <div>
        <div className="font-medium mb-1 flex items-center gap-1">
          <AlertTriangle className="w-4 h-4 text-amber-600" /> โทรหาทีมเมื่อ
        </div>
        <ul className="list-disc pl-5 space-y-1">
          {s.call.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default function App() {
  const [lang, setLang] = useLocalStorage("lang", "th");
  const t = languages[lang];
  const [dark, setDark] = useLocalStorage("dark", false);
  const [fontScale, setFontScale] = useLocalStorage("fontScale", 1);
  const [activeStep, setActiveStep] = useState(STEPS[0].key);

  useEffect(() => {
    document.documentElement.style.fontSize = `${16 * fontScale}px`;
    document.documentElement.classList.toggle("dark", dark);
  }, [fontScale, dark]);

  const printPlan = () => {
    window.print();
  };

  const stepContent = STEPS.find((s) => s.key === activeStep);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-neutral-950 dark:to-neutral-900 text-neutral-900 dark:text-neutral-100">
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-neutral-950/50 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Hospital className="w-6 h-6" />
            <div>
              <h1 className="text-lg sm:text-2xl font-bold leading-tight">
                {t.appTitle}
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                {t.tagline}
              </p>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <AccessibleButton
              onClick={() => setLang(lang === "th" ? "en" : "th")}
              className="bg-neutral-100 dark:bg-neutral-800"
            >
              <Languages className="w-4 h-4" /> {lang.toUpperCase()}
            </AccessibleButton>
            <AccessibleButton
              onClick={() => setDark(!dark)}
              className="bg-neutral-100 dark:bg-neutral-800"
            >
              {dark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
              {dark ? "โหมดสว่าง" : "โหมดมืด"}
            </AccessibleButton>
            <div className="hidden sm:flex items-center gap-1">
              <AccessibleButton
                onClick={() =>
                  setFontScale(Math.max(0.8, +(fontScale - 0.1).toFixed(2)))
                }
                className="bg-neutral-100 dark:bg-neutral-800"
              >
                <Minus className="w-4 h-4" />
              </AccessibleButton>
              <Badge>{Math.round(fontScale * 100)}%</Badge>
              <AccessibleButton
                onClick={() =>
                  setFontScale(Math.min(1.6, +(fontScale + 0.1).toFixed(2)))
                }
                className="bg-neutral-100 dark:bg-neutral-800"
              >
                <Plus className="w-4 h-4" />
              </AccessibleButton>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-8">
        {/* Hero / Quick actions */}
        <div className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl p-6 bg-white/80 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 shadow">
            <div className="bg-neutral-100 dark:bg-neutral-800 p-4 rounded-xl mb-4 border border-neutral-300 dark:border-neutral-700">
              <h3 className="text-lg font-semibold mb-2">วิธีการใช้โปรแกรม</h3>
              <ol className="list-decimal ml-5 space-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                <li>กดดูรายละเอียดตามหัวข้อแต่ละเรื่องที่ต้องการ</li>
                <li>สามารถพิมพ์ถาม-ตอบ AI ได้ ในหัวข้อ "ถามตอบ AI"</li>
              </ol>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <Heart className="w-6 h-6" />
              <h2 className="text-xl sm:text-2xl font-semibold">
                สำหรับผู้ดูแล
              </h2>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 text-sm sm:text-base">
              แนวทางในการดูแลผู้ป่วยเพื่อให้มีความสุขสบายพร้อมช่องทางติดต่อทีมโรงพยาบาลตลอดเวลา
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="#checklist">
                <AccessibleButton className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  <ClipboardList className="w-4 h-4" /> เช็กลิสต์การดูแล
                </AccessibleButton>
              </a>
              <a href="#symptoms">
                <AccessibleButton className="bg-neutral-100 dark:bg-neutral-800">
                  <Stethoscope className="w-4 h-4" /> อาการและวิธีดูแล
                </AccessibleButton>
              </a>
              <a href="#contact">
                <AccessibleButton className="bg-blue-600 text-white border-blue-700">
                  <Phone className="w-4 h-4" /> ติดต่อทีมโรงพยาบาล
                </AccessibleButton>
              </a>
              <a href="#ai">
                <AccessibleButton className="bg-neutral-100 dark:bg-neutral-800">
                  <Bot className="w-4 h-4" /> ถามผู้ช่วย AI
                </AccessibleButton>
              </a>
            </div>
          </div>
        </div>

        {/* Checklist */}
        <Section id="checklist" title={t.checklist} icon={ClipboardList}>
          <div className="flex flex-col lg:flex-row gap-4">
            <aside className="lg:w-72 shrink-0">
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-3 sticky top-24">
                <div className="text-sm font-medium mb-2">ขั้นตอน</div>
                <ol className="space-y-2">
                  {STEPS.map((s) => (
                    <li key={s.key}>
                      <button
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm border ${
                          activeStep === s.key
                            ? "bg-blue-50 border-blue-200 dark:bg-blue-900/30 dark:border-blue-800"
                            : "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800"
                        }`}
                        onClick={() => setActiveStep(s.key)}
                      >
                        {s.title}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
            <div className="flex-1 space-y-4">
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-white dark:bg-neutral-900">
                <h3 className="font-semibold mb-2">{stepContent.title}</h3>
                <ul className="space-y-2">
                  {stepContent.items.map((it, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5" />
                      <span className="text-sm">{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-white dark:bg-neutral-900">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4" /> สัญญาณเตือน (Red Flags)
                </h4>
                <ul className="list-disc pl-5 text-sm space-y-1">
                  <li>หอบมากขึ้นทันที/ริมฝีปากเขียว</li>
                  <li>ปวดรุนแรงไม่ทุเลาหลังให้ยาตามแผน</li>
                  <li>ซึมลงเร็ว/เรียกไม่ตื่น</li>
                  <li>อาเจียนเป็นเลือด/ถ่ายดำ</li>
                </ul>
                <div className="mt-3">
                  <a href="#contact">
                    <AccessibleButton className="bg-amber-600 text-white border-amber-700">
                      <AlertTriangle className="w-4 h-4" /> ติดต่อทีมทันที
                    </AccessibleButton>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Symptoms */}
        <Section id="symptoms" title={t.symptoms} icon={Stethoscope}>
          <div className="grid md:grid-cols-2 gap-4">
            {SYMPTOMS.map((s) => (
              <SymptomCard key={s.key} s={s} />
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title={t.contactTeam} icon={Phone}>
          <ContactCard />
          <div className="mt-3 text-xs text-neutral-500">
            ช่องทางการติดต่อทั้งหมดมีการเข้ารหัสระหว่างส่ง (TLS)
            และบันทึกการติดต่อเพื่อความต่อเนื่องของการดูแล ตามนโยบายของโรงพยาบาล
          </div>
        </Section>

        {/* Knowledge Base */}
        <Section id="knowledge" title={t.knowledge} icon={BookOpen}>
          <KnowledgeSearch />
        </Section>

        {/* AI */}
        <Section id="ai" title={t.faqAI} icon={Bot}>
          <AIWidget />
        </Section>

        {/* Resources */}
        <Section id="resources" title="ทรัพยากรและบริการ" icon={Users}>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-white dark:bg-neutral-900">
              <h4 className="font-medium mb-1">เบอร์สำคัญ</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>สายด่วนโรงพยาบาล (พิมพ์ตามหน่วยงาน)</li>
                <li>หน่วยฉุกเฉิน 1669</li>
                <li>กลุ่มผู้ดูแลในชุมชน/LINE OA</li>
              </ul>
            </div>
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 bg-white dark:bg-neutral-900">
              <h4 className="font-medium mb-1">การสนับสนุนจิตใจ</h4>
              <p>ติดต่อที่ปรึกษา/นักจิตวิทยา นัดหมายกลุ่มสนับสนุนการโศกเศร้า</p>
            </div>
            <div></div>
          </div>
        </Section>

        {/* Privacy */}
        <Section
          id="privacy"
          title="ความเป็นส่วนตัวและความปลอดภัย"
          icon={ShieldCheck}
        >
          <div className="text-sm space-y-2">
            <p>
              เว็บไซต์นี้ออกแบบตามหลักความเป็นส่วนตัวโดยการออกแบบ (Privacy by
              Design): การสื่อสารเข้ารหัส, การยืนยันตัวตนสองชั้น
              (สามารถเปิดใช้งาน), เก็บข้อมูลเท่าที่จำเป็น และบันทึกการเข้าถึง
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>สอดคล้อง PDPA (ประเทศไทย) และแนวทาง HIPAA เท่าที่ใช้ได้</li>
              <li>สิทธิในการเข้าถึง/ลบข้อมูลส่วนบุคคลตามคำร้อง</li>
              <li>บันทึกการยินยอม (Consent) ทุกครั้งที่แชร์ข้อมูล</li>
            </ul>
          </div>
        </Section>
      </main>

      <footer className="border-t border-neutral-200 dark:border-neutral-800 py-6 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Hospital Palliative Care — Prototype for
        education only.
      </footer>

      <style>{`
        @media print {
          header, #contact, #ai, #resources, #privacy, footer { display: none !important; }
          main { padding: 0; }
          section { break-inside: avoid; }
          body { background: white !important; }
        }
        .input { border-radius: 0.75rem; }
      `}</style>
    </div>
  );
  function SymptomCard({ s }) {
    return (
      <div className={`rounded-xl border ${s.color} p-4`}>
        {/* รูปเฉพาะการ์ดปวด */}
        {s.key === "pain" && (
          <div className="flex justify-center mb-3">
            <img
              src="/new_pain.jpg" // ถ้าใช้ไฟล์อื่น เปลี่ยน path ตรงนี้
              alt="Pain illustration"
              className="w-120 h-auto rounded-lg shadow-sm"
            />
          </div>
        )}

        {/* หัวข้อการ์ด */}
        <h3 className="text-lg font-semibold mb-3">{s.title}</h3>

        {/* เนื้อหาการ์ด: 3 คอลัมน์เหมือนเดิม */}
        <div className="grid md:grid-cols-3 gap-6 text-sm text-neutral-800 dark:text-neutral-200">
          {/* คอลัมน์ 1: ควรทำ */}
          <div>
            <div className="font-semibold mb-1">ควรทำ</div>
            <ul className="list-disc list-inside space-y-1">
              {s.do?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* คอลัมน์ 2: หลีกเลี่ยง */}
          <div>
            <div className="font-semibold mb-1">หลีกเลี่ยง</div>
            <ul className="list-disc list-inside space-y-1">
              {s.avoid?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* คอลัมน์ 3: โทรหาทีมเมื่อ */}
          <div>
            <div className="font-semibold mb-1">⚠ โทรหาทีมเมื่อ</div>
            <ul className="list-disc list-inside space-y-1">
              {s.call?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }
}
