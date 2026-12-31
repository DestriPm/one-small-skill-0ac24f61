console.log("Hello, make.fun!");
const crypto = require('node:crypto');
const receipt = crypto.randomBytes(16).toString('hex');
console.log(`Receipt: ${receipt}`);

function testSkill() {
    return true;
}
console.log("Test:", testSkill());
