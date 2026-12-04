import { renderMarkdown } from "./markdown.js";

renderMarkdown();

const THEME_STORAGE_KEY = "kirlang-theme";
const themeToggleBtn = document.getElementById("themeToggleBtn");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);

  const icon = themeToggleBtn?.querySelector(".material-icons");
  if (icon) {
    icon.textContent = isDark ? "light_mode" : "dark_mode";
  }

  if (themeToggleBtn) {
    const label = isDark ? "Switch to light theme" : "Switch to dark theme";
    themeToggleBtn.title = label;
    themeToggleBtn.setAttribute("aria-label", label);
  }
}

const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggleBtn?.addEventListener("click", () => {
  const nextTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  applyTheme(nextTheme);
});

const menuBtn = document.querySelector('.menu-btn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const sideDrawer = document.getElementById('sideDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const drawerLinks = document.querySelectorAll('.drawer-link:not(.drawer-link--source)');

function setDrawerState(open) {
  if (!sideDrawer || !drawerBackdrop || !menuBtn) return;

  sideDrawer.classList.toggle('is-open', open);
  drawerBackdrop.classList.toggle('is-open', open);
  sideDrawer.setAttribute('aria-hidden', String(!open));
  menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn?.addEventListener('click', () => {
  const isOpen = sideDrawer?.classList.contains('is-open');
  setDrawerState(!isOpen);
});

closeDrawerBtn?.addEventListener('click', () => setDrawerState(false));
drawerBackdrop?.addEventListener('click', () => setDrawerState(false));

drawerLinks.forEach((link) => {
  link.addEventListener('click', () => setDrawerState(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setDrawerState(false);
  }
});

document.querySelectorAll(".copy-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    const codeBlock = button.closest(".code-block");
    const code = codeBlock?.querySelector("code");
    const icon = button.querySelector(".material-icons");

    if (!code || !icon) return;

    try {
      await navigator.clipboard.writeText(code.textContent);

      icon.textContent = "check";
      button.title = "Copied!";
      button.setAttribute("aria-label", "Copied!");

      button.classList.add("is-copied");

      setTimeout(() => {
        icon.textContent = "content_copy";
        button.title = "Copy code";
        button.setAttribute("aria-label", "Copy code");
        button.classList.remove("is-copied");
      }, 1800);
    } catch (error) {
      button.title = "Copy failed";
      button.setAttribute("aria-label", "Copy failed");
    }
  });
});

const EXAMPLES = [
  {
    title: "Hello, World!",
    description: "Your first Kir program. Print a message to the console.",
    code: `imp "kir/io/println"

fun main() {
    println("Hello, World!")
}`
  },
  {
    title: "Variables and Constants",
    description: "Declare mutable variables with <code>let</code> and immutable variables with <code>const</code>. Kir also supports type inference.",
    code: `imp "kir/io/println"

fun main() {
    let name: string = "Kir"
    let version = 1

    const language = "Kir Programming Language"

    let score = 100
    score = 150

    println(name)
    println(version)
    println(language)
    println(score)
}`
  },
  {
    title: "Basic Data Types",
    description: "Kir is statically typed and supports integers, floating-point numbers, strings, characters and boolean values.",
    code: `imp "kir/io/println"

fun main() {
    let age: int = 16
    let temperature: float = 21.5
    let name: string = "Kir"
    let active: bool = true
    let letter: char = 'K'

    let largeNumber = 1000l
    let unsignedNumber = 255ub

    println(age)
    println(temperature)
    println(name)
    println(active)
    println(letter)
    println(largeNumber)
    println(unsignedNumber)
}`
  },
  {
    title: "Conditions",
    description: "Use <code>if</code>, <code>else if</code> and <code>else</code> to control program execution.",
    code: `imp "kir/io/println"

fun main() {
    let score = 85

    if score >= 90 {
        println("Excellent!")
    } else if score >= 70 {
        println("Good!")
    } else if score >= 50 {
        println("Passed!")
    } else {
        println("Failed!")
    }
}`
  },
  {
    title: "Loops",
    description: "Repeat instructions using <code>while</code> and <code>for</code> loops.",
    code: `imp "kir/io/println"

fun main() {
    println("While loop:")

    let i = 0

    while i < 5 {
        println(i)
        i += 1
    }

    println("For loop:")

    for number in 1..5 {
        println(number)
    }
}`
  },
  {
    title: "Functions",
    description: "Create reusable functions with typed parameters and return values.",
    code: `imp "kir/io/println"

fun add(a: int, b: int): int {
    return a + b
}

fun multiply(a: int, b: int): int {
    return a * b
}

fun main() {
    let sum = add(10, 20)
    let product = multiply(5, 4)

    println(sum)
    println(product)
}`
  },
  {
    title: "Arrays",
    description: "Store multiple values of the same type and access them using indexes.",
    code: `imp "kir/io/println"

fun main() {
    let numbers: int[] = [10, 20, 30, 40, 50]

    numbers[0] = 100

    println("Array length:")
    println(numbers.length)

    println("Array elements:")

    for i in 0..numbers.length - 1 {
        println(numbers[i])
    }
}`
  },
  {
    title: "Classes and Objects",
    description: "Create objects with constructors, fields and methods.",
    code: `imp "kir/io/println"

pub class Player {
    pub let name: string
    pub let health: int

    pub Player(name: string, health: int) {
        this.name = name
        this.health = health
    }

    pub fun takeDamage(amount: int) {
        this.health = this.health - amount
    }

    pub fun getHealth(): int {
        return this.health
    }
}

fun main() {
    let player: Player = new Player("Alex", 100)

    println(player.name)
    println(player.getHealth())

    player.takeDamage(25)

    println(player.getHealth())
}`
  },
  {
    title: "Inheritance",
    description: "Extend an existing class and reuse its accessible methods.",
    code: `imp "kir/io/println"

pub class Animal {
    pub Animal() {}

    pub fun speak() {
        println("Animal sound")
    }
}

pub class Dog: Animal {
    pub Dog() {}

    pub fun bark() {
        println("Woof!")
    }
}

fun main() {
    let dog: Dog = new Dog()

    dog.speak()
    dog.bark()
}`
  },
  {
    title: "Enums",
    description: "Define a type containing a fixed set of named values.",
    code: `imp "kir/io/println"

enum Direction {
    North,
    South,
    East,
    West
}

fun main() {
    let direction = Direction.North

    if direction == Direction.North {
        println("Moving north")
    } else {
        println("Moving in another direction")
    }
}`
  },
  {
    title: "Generic Classes",
    description: "Use generic type parameters to create reusable classes.",
    code: `imp "kir/io/println"

pub class Box<T> {
    pub let value: T

    pub Box(value: T) {
        this.value = value
    }

    pub fun getValue(): T {
        return this.value
    }
}

fun main() {
    let numberBox: Box<int> = new Box<int>(42)
    let textBox: Box<string> = new Box<string>("Hello")

    println(numberBox.getValue())
    println(textBox.getValue())
}`
  },
  {
    title: "Random Number Generator",
    description: "Generate a random integer using the Kir standard library.",
    code: `imp "kir/io/println"
imp "kir/util/random"

fun main() {
    let rand = randomInt(1, 100)

    println("Random number:")
    println(rand)
}`
  },
  {
    title: "String Interpolation",
    description: "Insert variables and expressions directly into strings using <code>%{}</code>.",
    code: `imp "kir/io/println"

fun main() {
    let language = "Kir"
    let version = 1
    let year = 2026

    let message = "Welcome to %{language}!"
    let versionInfo = "Version: %{version}"
    let releaseYear = "Year: %{year}"

    println(message)
    println(versionInfo)
    println(releaseYear)
}`
  },
  {
    title: "Simple Calculator",
    description: "A command-line calculator that accepts two numbers and an operator. It also checks for division by zero.",
    code: `imp "kir/os/input"
imp "kir/io/println"
imp "kir/lang/types"

fun main() {
    let first = parseInt(input("Enter the first number: "))
    let operator = input("Enter an operator: ")
    let second = parseInt(input("Enter the second number: "))

    if operator == "+" {
        println(first + second)
    } else if operator == "-" {
        println(first - second)
    } else if operator == "*" {
        println(first * second)
    } else if operator == "/" {
        if second == 0 {
            println("Error: division by zero")
        } else {
            println(first / second)
        }
    } else {
        println("Unknown operator")
    }
}`
  },
  {
    title: "FizzBuzz",
    description: "A classic programming exercise using loops, conditions and the modulo operator.",
    code: `imp "kir/io/println"

fun main() {
    for i in 1..100 {
        if i % 15 == 0 {
            println("FizzBuzz")
        } else if i % 3 == 0 {
            println("Fizz")
        } else if i % 5 == 0 {
            println("Buzz")
        } else {
            println(i)
        }
    }
}`
  },
  {
    title: "Fibonacci Sequence",
    description: "Calculate and print the first 15 numbers of the Fibonacci sequence.",
    code: `imp "kir/io/println"

fun main() {
    let a = 0
    let b = 1

    let i = 0

    while i < 15 {
        println(a)

        let next = a + b
        a = b
        b = next

        i += 1
    }
}`
  },
  {
    title: "Kir vs Python",
    description: "Printing Hello, World!",
    compare: {
      otherLang: "Python",
      kir: `imp "kir/io/println"

fun main() {
    println("Hello, World!")
}`,
      other: `print("Hello, World!")`
    }
  },
  {
    title: "Kir vs Java",
    description: "Declaring a function that adds two integers.",
    compare: {
      otherLang: "Java",
      kir: `fun add(a: int, b: int): int {
    return a + b
}`,
      other: `public static int add(int a, int b) {
    return a + b;
}`
    }
  },
  {
    title: "Kir vs C++",
    description: "Creating a variable and printing its value.",
    compare: {
      otherLang: "C++",
      kir: `imp "kir/io/println"

fun main() {
    let number: int = 42
    println(number)
}`,
      other: `#include <iostream>

int main() {
    int number = 42;
    std::cout << number << std::endl;

    return 0;
}`
    }
  },
  {
    title: "Kir vs Kotlin",
    description: "Declaring a variable and checking a condition.",
    compare: {
      otherLang: "Kotlin",
      kir: `imp "kir/io/println"

fun main() {
    let age = 18

    if age >= 18 {
        println("Adult")
    } else {
        println("Underage")
    }
}`,
      other: `fun main() {
    val age = 18

    if (age >= 18) {
        println("Adult")
    } else {
        println("Underage")
    }
}`
    }
  }
];

const exampleCounter = document.getElementById("exampleCounter");
const exampleTitle = document.getElementById("exampleTitle");
const exampleDesc = document.getElementById("exampleDesc");
const prevExampleBtn = document.getElementById("prevExampleBtn");
const nextExampleBtn = document.getElementById("nextExampleBtn");
const viewerStage = document.getElementById("viewerStage");

const singleCodeBlock = document.getElementById("singleCodeBlock");
const singleCodeContent = document.getElementById("singleCodeContent");

const compareCodeBlocks = document.getElementById("compareCodeBlocks");
const compareOtherLabel = document.getElementById("compareOtherLabel");
const compareKirContent = document.getElementById("compareKirContent");
const compareOtherContent = document.getElementById("compareOtherContent");

let currentExampleIndex = 0;

function resetCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    const icon = btn.querySelector(".material-icons");
    if (icon) icon.textContent = "content_copy";
    btn.title = "Copy code";
    btn.setAttribute("aria-label", "Copy code");
    btn.classList.remove("is-copied");
  });
}

function renderExample(index) {
  if (!exampleCounter || !exampleTitle || !exampleDesc) return;

  const total = EXAMPLES.length;
  currentExampleIndex = ((index % total) + total) % total;
  const item = EXAMPLES[currentExampleIndex];

  exampleCounter.textContent = `${currentExampleIndex + 1} / ${total}`;
  exampleTitle.textContent = item.title;
  exampleDesc.innerHTML = item.description;

  resetCopyButtons();

  if (item.compare) {
    singleCodeBlock.hidden = true;
    compareCodeBlocks.hidden = false;
    compareOtherLabel.textContent = item.compare.otherLang;
    compareKirContent.textContent = item.compare.kir;
    compareOtherContent.textContent = item.compare.other;
  } else {
    compareCodeBlocks.hidden = true;
    singleCodeBlock.hidden = false;
    singleCodeContent.textContent = item.code;
  }

  if (viewerStage) {
    viewerStage.style.animation = "none";
    viewerStage.offsetHeight;
    viewerStage.style.animation = "";
  }
}

if (exampleCounter && prevExampleBtn && nextExampleBtn) {
  prevExampleBtn.addEventListener("click", () => {
    renderExample(currentExampleIndex - 1);
  });

  nextExampleBtn.addEventListener("click", () => {
    renderExample(currentExampleIndex + 1);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      renderExample(currentExampleIndex - 1);
    } else if (event.key === "ArrowRight") {
      renderExample(currentExampleIndex + 1);
    }
  });

  renderExample(0);
}
