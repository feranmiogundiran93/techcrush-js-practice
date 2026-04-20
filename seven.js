function formatName(firstName, lastName){
let realFirst = firstName.trim();
let formattedFirst = realFirst.charAt(0).toUpperCase() + realFirst.slice(1).toLowerCase();
let formattedLast = lastName.trim().toUpperCase();
return `${formattedLast}, ${formattedFirst}`;}

console.log(formatName(" oluwaferanmi", " ogundiran "));
