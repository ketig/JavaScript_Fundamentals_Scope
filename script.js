function showSection(sectionId) {
  // დამალე ყველა სექცია
  const sections = document.querySelectorAll(".section");
  sections.forEach((section) => section.classList.remove("active"));

  // წაშალე active ყველა ღილაკიდან
  const buttons = document.querySelectorAll(".nav-btn");
  buttons.forEach((btn) => btn.classList.remove("active"));

  // აჩვენე არჩეული სექცია
  document.getElementById(sectionId).classList.add("active");

  // დაამატე active დაკლიკულ ღილაკს
  event.target.classList.add("active");
}

function runScopeDemo() {
  const output = document.getElementById("scope-output");
  let result = "";

  result += "<strong>სქოუფის ჯაჭვის დემონსტრირება:</strong><br><br>";

  let global = "გლობალური";

  function level1() {
    let level1Var = "დონე 1";

    function level2() {
      let level2Var = "დონე 2";

      function level3() {
        let level3Var = "დონე 3";
        return `
                            დონე 3 შეუძლია წვდომა: ${level3Var}<br>
                            დონე 3 შეუძლია წვდომა: ${level2Var}<br>
                            დონე 3 შეუძლია წვდომა: ${level1Var}<br>
                            დონე 3 შეუძლია წვდომა: ${global}
                        `;
      }

      return level3();
    }

    return level2();
  }

  result += level1();
  result += "<br><br><strong>ჰოისტინგის დემო:</strong><br><br>";

  result += `დეკლარაციამდე: ${typeof hoistedVar}<br>`;
  var hoistedVar = "მე ვჰოისტინგდები!";
  result += `დეკლარაციის შემდეგ: ${hoistedVar}`;

  output.innerHTML = result;
}

function runClosureDemo() {
  const output = document.getElementById("closure-output");
  let result = "";

  result += "<strong>Counter-ის შექმნა Closure-ით:</strong><br><br>";

  function createCounter(name) {
    let count = 0;
    return {
      increment() {
        count++;
        return `${name}: ${count}`;
      },
      decrement() {
        count--;
        return `${name}: ${count}`;
      },
      getCount() {
        return `${name}: ${count}`;
      },
    };
  }

  const counter1 = createCounter("Counter 1");
  const counter2 = createCounter("Counter 2");

  result += counter1.increment() + "<br>";
  result += counter1.increment() + "<br>";
  result += counter2.increment() + "<br>";
  result += counter1.getCount() + "<br>";
  result += counter2.getCount() + "<br>";
  result +=
    "<br>გაითვალისწინეთ: თითოეულ counter-ს აქვს საკუთარი პრივატული count!";

  output.innerHTML = result;
}

function runDestructuringDemo() {
  const output = document.getElementById("destructuring-output");
  let result = "";

  result += "<strong>მასივის დესტრუქტურიზაცია:</strong><br><br>";

  const colors = ["წითელი", "მწვანე", "ლურჯი", "ყვითელი"];
  const [first, second, ...rest] = colors;

  result += `პირველი: ${first}<br>`;
  result += `მეორე: ${second}<br>`;
  result += `დანარჩენი: ${rest.join(", ")}<br><br>`;

  result += "<strong>ობიექტის დესტრუქტურიზაცია:</strong><br><br>";

  const person = {
    name: "ანა",
    age: 28,
    city: "თბილისი",
    country: "საქართველო",
  };

  const { name, age, ...location } = person;

  result += `სახელი: ${name}<br>`;
  result += `ასაკი: ${age}<br>`;
  result += `ლოკაცია: ${JSON.stringify(location)}<br><br>`;

  result += "<strong>ჩადგმული დესტრუქტურიზაცია:</strong><br><br>";

  const data = {
    user: {
      info: {
        firstName: "გიორგი",
        lastName: "ბერიძე",
      },
    },
  };

  const {
    user: {
      info: { firstName, lastName },
    },
  } = data;
  result += `სრული სახელი: ${firstName} ${lastName}`;

  output.innerHTML = result;
}

function runSpreadDemo() {
  const output = document.getElementById("spread-output");
  let result = "";

  result += "<strong>Rest პარამეტრი:</strong><br><br>";

  function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
  }

  result += `sum(1, 2, 3, 4, 5) = ${sum(1, 2, 3, 4, 5)}<br><br>`;

  result += "<strong>Spread ოპერატორი:</strong><br><br>";

  const arr1 = [1, 2, 3];
  const arr2 = [4, 5, 6];
  const combined = [...arr1, ...arr2];

  result += `[${arr1}] + [${arr2}] = [${combined}]<br><br>`;

  result += "<strong>ობიექტის Spread:</strong><br><br>";

  const defaults = { theme: "ღია", lang: "ქართული" };
  const userPrefs = { theme: "მუქი" };
  const config = { ...defaults, ...userPrefs };

  result += `ნაგულისხმევი: ${JSON.stringify(defaults)}<br>`;
  result += `მომხმარებლის პარამეტრები: ${JSON.stringify(userPrefs)}<br>`;
  result += `გაერთიანებული Config: ${JSON.stringify(config)}`;

  output.innerHTML = result;
}

function runArrowDemo() {
  const output = document.getElementById("arrow-output");
  let result = "";

  result += "<strong>Arrow ფუნქციის სინტაქსი:</strong><br><br>";

  const multiply = (a, b) => a * b;
  const square = (x) => x * x;
  const greet = () => "გამარჯობა!";

  result += `multiply(3, 4) = ${multiply(3, 4)}<br>`;
  result += `square(5) = ${square(5)}<br>`;
  result += `greet() = ${greet()}<br><br>`;

  result += '<strong>"this" Binding-ის დემო:</strong><br><br>';

  const obj = {
    name: "Counter",
    count: 0,
    regularFunction: function () {
      return `ჩვეულებრივი: this.name = ${this.name}`;
    },
    arrowFunction: () => {
      return `Arrow: this.name = ${this.name} (undefined!)`;
    },
  };

  result += obj.regularFunction() + "<br>";
  result += obj.arrowFunction() + "<br><br>";
  result += 'Arrow ფუნქციები იღებენ "this"-ს გარე სქოუფიდან!';

  output.innerHTML = result;
}
