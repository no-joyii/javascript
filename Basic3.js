let userName = "Emmanuel"; // Global scope

function checkAccess(age) {
    let message; // Function scope

    if (age >= 18) {
        let status = "Adult"; // Block scope
        message = `${userName} is an ${status} and has access.`;
    } else {
        let status = "Minor"; // Block scope
        message = `${userName} is a ${status} and has no access.`;
    }

    // console.log(status); ❌ ERROR (block scoped)
    return message;
}

console.log(checkAccess(20));
console.log(checkAccess(15));