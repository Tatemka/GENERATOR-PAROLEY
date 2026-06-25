import secrets
from time import sleep
import os
import sys

def clear():
    os.system('cls' if os.name == 'nt' else 'clear')

def fill():
    print("\033[44;37m", end="")  # Синий фон, белый текст
    for _ in range(60):
        print(" " * 200)
    print("\033[H", end="")

desktop = os.path.join(os.path.expanduser("~"), "Desktop")
history_folder = os.path.join(desktop, "GENERATOR PAROLEY History")

if not os.path.exists(history_folder):
    os.makedirs(history_folder)

clear()
fill()

print("Это генератор паролей")
print("Я могу сделать пароль на 50 символов")

digits = "0123456789"
symbols = "!@#$%^&*()-_=+"
lowercase = "abcdefghijklmnopqrstuvwxyz"
uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

all_chars = digits + symbols + lowercase + uppercase

while True:
    print("Вы хотите пароль? (Y или N)")
    otv = input().upper()

    if otv == "Y":
        dlina = int(input("Введите длину пароля: "))
        password = "".join(secrets.choice(all_chars) for _ in range(dlina))

        print("Ваш пароль:", password)

        # Подсчёт количества файлов
        files = os.listdir(history_folder)
        file_number = len(files) + 1

        # Имя файла
        filename = f"password_{file_number}.txt"
        filepath = os.path.join(history_folder, filename)

        # Сохранение пароля
        with open(filepath, "w", encoding="utf-8") as file:
            file.write(password)

        print(f"Пароль сохранён: {os.path.abspath(filepath)}")

        sleep(5)

    elif otv == "N":
        print("Выход из программы...")
        sleep(2)
        break

    else:
        print("Пожалуйста, введите Y или N")
