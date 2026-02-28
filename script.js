let originalString = "I love my country Pakistan</br>I like my city Faisalabad</br>I love my Homeland"
var cities = ["Faisalabad", "Lahore", "Karachi", "Islamabad", "Burewala", "Sheikhupura", "Kashmir"]


// Toastify Error
const toastifyError = (msg) => {
    Toastify({
        text: msg,
        duration: 3000,
        close: true,
        gravity: "top", // `top` or `bottom`
        position: "left", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
            background: "linear-gradient(to right, #000000, #fc0a0a)",
        },
        onClick: function () { } // Callback after click
    }).showToast();
}

// Convert to LowerCase
function convertToLowercase() {
    document.getElementById("output").innerHTML = ""
    let name = document.getElementById("inputField").value;
    if (!name) {
        let updatedOriginalString = originalString.toLowerCase();
        document.getElementById("output").innerHTML = updatedOriginalString;
        document.getElementById("output").style.textAlign = 'center'
        return;
    }
    let updatedName = name.toLowerCase();
    document.getElementById("output").innerText = updatedName;
    document.getElementById("output").style.textAlign = 'center'
}

// Convert to UpperCase
function convertToUppercase() {
    document.getElementById("output").innerHTML = ""
    let name = document.getElementById("inputField").value;
    if (!name) {
        let updatedOriginalString = originalString.toUpperCase();
        document.getElementById("output").innerHTML = updatedOriginalString;
        document.getElementById("output").style.textAlign = 'center'
        return;
    }
    let updatedName = name.toUpperCase();
    document.getElementById("output").innerText = updatedName
    document.getElementById("output").style.textAlign = 'center'
}

// Convert to Capitalize
function convertToCapitalize() {
    document.getElementById("output").innerHTML = ""
    let name = document.getElementById("inputField").value;
    let firstLetter = name.charAt(0).toUpperCase();
    let remainingLetters = name.slice(1).toLowerCase();
    let fullName = firstLetter + remainingLetters
    if (!name) {
        toastifyError("Please enter a text")
        return;
    }
    document.getElementById("output").innerText = fullName
    document.getElementById("output").style.textAlign = 'center'
}

// Convert to Capitalize
// function convertToCapitalize() {
//     let name = document.getElementById("inputField").value;
//     if (!name) {
//         document.getElementById("output").innerHTML = '<span style="text-transform: capitalize;">' + originalString + '</span>'
//         document.getElementById("output").style.textAlign = 'center'
//         return;
//     }
//     let lowerName = name.toLowerCase();
//     document.getElementById("output").innerHTML = '<span style="text-transform: capitalize;">' + lowerName + '</span>'
//     document.getElementById("output").style.textAlign = 'center'
// }

// Better Formatting
function betterFormatting() {
    document.getElementById("output").innerHTML = ""
    let name = document.getElementById("inputField").value;
    if (!name) {
        toastifyError("Please enter a text")
        return;
    }
    let lowerName = name.toLowerCase();
    document.getElementById("output").innerHTML = '<span style="text-transform: capitalize;">' + lowerName + '</span>'
    document.getElementById("output").style.textAlign = 'center'
}

// Print All Cities
function printAllCitites() {
    document.getElementById("output").innerHTML = ""
    for (let i = 0; i < cities.length; i++) {
        let num = i + 1;
        document.getElementById("output").innerHTML += num + ') ' + cities[i] + '</br>'
    }
    document.getElementById("output").style.textAlign = 'center'
}

// Add Your City In List
function addCityInList() {
    document.getElementById("output").innerHTML = ""
    let cityName = document.getElementById("inputField").value;
    if (!cityName) {
        toastifyError("Please type your city name")
        return;
    }
    let firstLetter = cityName.charAt(0).toUpperCase()
    let remainingLetters = cityName.slice(1).toLowerCase()
    let updatedCityName = firstLetter + remainingLetters

    let isCityFound = cities.includes(updatedCityName)
    if (!isCityFound) {
        document.getElementById("output").innerHTML = '<span style="font-size: 20px; color: green">' + updatedCityName + '</span> <span> has been successfully added in the list </span>'
        document.getElementById("output").style.textAlign = 'center'
        cities.push(updatedCityName)
    } else {
        document.getElementById("output").innerHTML = '<span style="font-size: 20px; color: red">' + updatedCityName + '</span> <span> is already in the list </span>'
        document.getElementById("output").style.textAlign = 'center'
    }

}

// Check Your City In List
function checkCityInList() {
    document.getElementById("output").innerHTML = ""
    let cityName = document.getElementById("inputField").value;
    if (!cityName) {
        toastifyError("Please type your city name")
        return;
    }
    let firstLetter = cityName.charAt(0).toUpperCase()
    let remainingLetters = cityName.slice(1).toLowerCase()
    let updatedCityName = firstLetter + remainingLetters

    let isCityFound = cities.includes(updatedCityName)
    if (!isCityFound) {
        document.getElementById("output").innerHTML = '<span style="font-size: 20px; color: red">' + updatedCityName + '</span> <span> is not in the list </span>'
        document.getElementById("output").style.textAlign = 'center'
    }
    else {
        document.getElementById("output").innerHTML = '<span style="font-size: 20px; color: green">' + updatedCityName + '</span> <span> found in the list </span>'
        document.getElementById("output").style.textAlign = 'center'
    }
}

// Find This Word
function findWord() {
    let string = "I love my country Pakistan.I like my city Faisalabad.I love my love my Homeland"
    document.getElementById("output").innerHTML = ""
    let word = document.getElementById("inputField").value;
    let foundWord = string.indexOf(word)

    if (!word) {
        toastifyError("Please enter a word")
        return;
    }

    if (foundWord != -1) {
        document.getElementById("output").innerHTML = "<span>" + word + " " + "found at index " + foundWord + "</span>"
        document.getElementById("output").style.textAlign = 'center'
    } else {
        document.getElementById("output").innerHTML = "<span>" + word + " " + "not found </span>"
        document.getElementById("output").style.textAlign = 'center'
    }

}

// Replace this word
function replaceWord() {
    document.getElementById("output").innerHTML = ""
    let word = document.getElementById("inputField").value;
    if (!word) {
        toastifyError("Please enter a word")
    }
    let newWord = word.replaceAll("-", "").replaceAll("_", "").replaceAll(".", "").replaceAll(" ", "")
    document.getElementById("output").innerHTML = newWord
    document.getElementById("output").style.textAlign = 'center'
}

// Button for Clear Output
document.getElementById("clearOutput").onclick = () => {
    document.getElementById("output").innerText = ""
}

// Button for Clear Input field
document.getElementById("clearText").onclick = () => {
    document.getElementById("inputField").value = ""
}