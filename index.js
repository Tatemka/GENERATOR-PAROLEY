#!/usr/bin/env node

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const digits = "0123456789";
const symbols = "!@#$%^&*()-_=+";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const allChars = digits + symbols + lowercase + uppercase;

function generatePassword(length = 50) {
    let password = '';
    for (let i = 0; i < length; i++) {
        password += allChars[crypto.randomInt(0, allChars.length)];
    }
    return password;
}

// CLI-интерфейс
if (require.main === module) {
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log("Это генератор паролей");
    console.log("Я могу сделать пароль на 50 символов");

    readline.question("Вы хотите пароль? (Y или N) ", (otv) => {
        if (otv.toUpperCase() === "Y") {
            const password = generatePassword(50);
            console.log("Ваш пароль:", password);
            
            // Сохраняем в файл
            const desktop = path.join(require('os').homedir(), "Desktop");
            const historyFolder = path.join(desktop, "GENERATOR PAROLEY History");
            if (!fs.existsSync(historyFolder)) {
                fs.mkdirSync(historyFolder, { recursive: true });
            }
            
            const files = fs.readdirSync(historyFolder);
            const fileNumber = files.length + 1;
            const filepath = path.join(historyFolder, `password_${fileNumber}.txt`);
            fs.writeFileSync(filepath, password, 'utf8');
            console.log(`Пароль сохранён: ${filepath}`);
        }
        readline.close();
    });
}

module.exports = { generatePassword };