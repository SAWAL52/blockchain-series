const crypto= require("crypto");
function sha256(text){
    return crypto.createHash("sha256").update(text).digest("hex");
}

function mine(data, difficulty) {
    let nonce = 0;
    let hash = sha256(data + nonce);

    while (!hash.startsWith("0".repeat(difficulty))) {
        nonce++;
        hash = sha256(data + nonce);
    }

    return { nonce, hash };
}

console.log(mine("Sita pays Ram 50", 3));
