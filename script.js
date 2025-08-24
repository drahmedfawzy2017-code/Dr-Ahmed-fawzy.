const sections = {
  "أدعية للرزق": [
    "اللهم ارزقني رزقًا واسعًا حلالًا طيبًا مباركًا فيه كما تحب وترضى.",
    "اللهم افتح لي أبواب رحمتك ورزقك من حيث لا أحتسب.",
    "اللهم اجعلني من المتوكلين عليك في طلب الرزق الحلال.",
    "اللهم بارك لي في مالي وولدي وعملي واجعلها عونًا لي على طاعتك.",
    "اللهم اجعل رزقي مثل الغيث المبارك أينما وقع نفع.",
    "اللهم ارزقني من بركات السماء والأرض وارحمني برزقك الواسع.",
    "اللهم ارزقني برزق لم أتوقعه وخير لم أحتسبه.",
    "اللهم اجعل يدي دائمًا معطاءة بالخير لا ممسوكة عن البر.",
    "اللهم ارزقني رزقًا طيبًا يغنيني عن سؤال الناس.",
    "اللهم وسع رزقي وبارك لي في كل ما أعطيتني."
  ],
  "أدعية للراحة البال": [
    "اللهم اجعل قلبي مطمئنًا بذكرك، راضيًا بقضائك، ساكنًا بحكمك.",
    "اللهم أنزل على قلبي السكينة واغمره بالراحة والاطمئنان.",
    "اللهم أبعد عني القلق والحزن وضيق الصدر.",
    "اللهم اجعل لي من كل همٍ فرجًا ومن كل ضيقٍ مخرجًا.",
    "اللهم امنحني الطمأنينة والراحة في كل أمور حياتي.",
    "اللهم اجعل نفسي قريرة العين، ساكنة الروح، مطمئنة بذكرك.",
    "اللهم اجعل راحتي في قربي منك، وأنسي في طاعتك.",
    "اللهم أبعد عني الهم والغم واجعلني من المبشرين بالجنة.",
    "اللهم ارزقني رضاك وراحة البال في الدنيا والآخرة.",
    "اللهم اجعل صدري منشرحًا وقلبي مطمئنًا بذكرك."
  ]
};

const sectionsNav = document.getElementById("sectionsNav");
const sectionTitle = document.getElementById("sectionTitle");
const duasList = document.getElementById("duasList");

Object.keys(sections).forEach(section => {
  const btn = document.createElement("button");
  btn.textContent = section;
  btn.addEventListener("click", () => {
    sectionTitle.textContent = section;
    duasList.innerHTML = "";
    sections[section].forEach(dua => {
      const li = document.createElement("li");
      li.textContent = dua;
      duasList.appendChild(li);
    });
  });
  sectionsNav.appendChild(btn);
});

document.getElementById("year").textContent = new Date().getFullYear();