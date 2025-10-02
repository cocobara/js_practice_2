const original = {
  name: "Alice",
  settings: {
    theme: "dark",
    languages: ["en", "ru"]
  }
};
let copy={};
function deepClone(obj){
    copy = structuredClone(original);
}
deepClone();
copy.settings.theme = "light";
copy.settings.languages.push("fr");

console.log(original) ;
console.log(copy);