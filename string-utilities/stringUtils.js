
/*Converts the first letter of a string to
uppercase.
*/
function capitalize(str) {
    if (typeof str !== "string" || str.length === 0) {
        return str;
    }

const firstChar = str.charAt(0);
const regex = /[a-zA-Z]/;

if (regex.test(firstChar)) {
    return firstChar.toUpperCase() + str.slice(1);
} else {
    return str;
    }
}

//Reverses Characters in a string
function reverse(str) {
    return [...str].reverse().join("");
}

console.log(reverse("munch"));

function contains(str , substr) {
    if (str.includes(substr)) {
    return true;
} else {
    return false
    }
}

module.exports = { capitalize, reverse };
