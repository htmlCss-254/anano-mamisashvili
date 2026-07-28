let celsius = Number(prompt('Enter temperature in Celsius:'));
let fahrenheit = (celsius * 1.8) + 32 ;
alert ('Temperature in fahrenheit: '+ fahrenheit);

const tempParagraph = document.querySelector('#temp-text');
tempParagraph.innerHTML = "your result of fahrenheit";

const newElement = document.createElement('p');
newElement.textContent = "Data successfully processed by the meteorological system.";
document.body.appendChild (newElement); // ეს არ გვისწავლია და მე თვითონ მოვიძიე, რადგან თავი ამტკივდა ჩემი აქედან შექმნილი პარაგრაფის ძებნაში, რომელიც არ ჩანდა //
