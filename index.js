const passwordLength = document.getElementById("passwordLength");
const includeLowercase = document.getElementById("lowerCase");
const includeUppercase = document.getElementById("upperCase");
const includeNumbers = document.getElementById("number");
const includeSymbols = document.getElementById("symbol");
const result = document.getElementById("password");

function generatePassword(){
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$^%&*()_+-=";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase.checked ? lowercaseChars : "";
    allowedChars += includeUppercase.checked ? uppercaseChars : "";
    allowedChars += includeNumbers.checked ? numberChars : "";
    allowedChars += includeSymbols.checked ? symbolChars : "";

    if(passwordLength.value < 4){
        result.value = "Length must be at least 4";
        return;
    }
    if(allowedChars.length === 0){
        result.value = "Select at least 1 character type";
        return;
    }

    for(let x = 0; x < passwordLength.value; x++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    result.value = password;
}