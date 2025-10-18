import codes from "./cardsObj";

export class MainDriver {
  constructor(container) {
    this.container = container;
    this.AddToDOM();
    this.hand = new MakeEvents(this.container, codes);
  }

  AddToDOM() {
    this.container.innerHTML = `<div class="validator__body">
    <div class="validator__content">
        <div class="validator__widget widget">
        <ul class="widget__list">
           <div class="widget__item_absolute">
             <li class="widget__item visa"><span class="card__tittle visually_hidden">Visa</span></li>
           </div>
           <div class="widget__item_absolute">
             <li class="widget__item mastercard"><span class="card__tittle visually_hidden">MasterCard</span>
             </li>
           </div>
           <div class="widget__item_absolute">
             <li class="widget__item amex"><span class="card__tittle visually_hidden">American Express</span></li>
           </div>
           <div class="widget__item_absolute">
             <li class="widget__item discover"><span class="card__tittle visually_hidden">Discover</span></li>
           </div>
           <div class="widget__item_absolute">
             <li class="widget__item jcb"><span class="card__tittle visually_hidden">JCB</span></li>
           </div>
           <div class="widget__item_absolute">
             <li class="widget__item diners"><span class="card__tittle visually_hidden">Dinners Club</span></li>
           </div>
           <div class="widget__item_absolute">
             <li class="widget__item mir"><span class="card__tittle visually_hidden">МИР</span></li>
           </div>
         </ul>
        <form class="widget__form">
          <div class="widget__row">
            <input class="input" type="number" placeholder="Enter the card number">
            <button class="button" type="submit">Click to Validate</button>
          </div>
          <div class="mes d_none">
            <p class="text"></p>
          </div>
        </form>
      </div>
    </div>
  </div>`;
  }
}

/*
American Express	34, 37	15
Diners Club - Carte Blanche	300, 301, 302, 303, 304, 305	14
Diners Club - International	36	14
Diners Club - USA & Canada	54	16
Discover	6011, 622126 to 622925, 644, 645, 646, 647, 648, 649, 65	16-19
InstaPayment	637, 638, 639	16
JCB	3528 to 3589	16-19
Maestro	5018, 5020, 5038, 5893, 6304, 6759, 6761, 6762, 6763	16-19
MasterCard	51, 52, 53, 54, 55, 222100-272099	16
Visa	4	13-16-19
Visa Electron	4026, 417500, 4508, 4844, 4913, 4917	16
*/

export class MakeEvents {
  constructor(container, codes) {
    //this.widget = widget;
    this.codes = codes;
    this.container = container;
    this.input = this.container.querySelector(".input");

    this.mes = this.container.querySelector(".mes");
    this.mesText = this.container.querySelector(".text");
    this.widgetList = this.container.querySelector(".widget__list");
    // this.validator = new Validation(this.paySistem);
    this.form = this.container.querySelector(".widget__form");
    this.button = this.container.querySelector(".button");

    this.toListen();
  }

  toListen() {
    this.input.addEventListener("input", () => this.fInput());
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      this.bInput();
    });
  }

  getlen(obj) {
    return Array.from(obj).length;
  }

  fInput() {
    const inputed = this.input.value;
    if (this.getlen(inputed) === 2) {
      this.getBnk(inputed);
    } else if (this.getlen(inputed) < 2) {
      this.clean();
    }
  }

  bInput() {
    const value = this.input.value;

    if (Number(value[0]) > 0) {
      const res = this.isValid(value);

      let bn = this.getBnk(value);

      if (res) {
        this.clean();
        this.removeMes();
        this.addMes(
          `The card is valid, the ${bn.fullName} payment system`,
          "colorValid",
          "bgValid",
        );
        this.addCheckedTransparent(bn.name);
      } else {
        this.addMes("The card is not valid", "colorInvalid", "bgInvalid");
        this.clean();
      }
    }
  }

  getBnk(stringTwoNumber) {
    const S1 = stringTwoNumber[0] + stringTwoNumber[1];
    const S2 = stringTwoNumber[0];
    console.log(stringTwoNumber);
    console.log(S1, "  ---     ", S2);
    if (typeof this.codes[S1] == "object") {
      console.log(this.codes[S1].name);
      this.clean();
      this.addCheckedTransparent(this.codes[S1].name);
      return this.codes[S1];
    } else if (typeof this.codes[S2] == "object") {
      console.log(this.codes[S2].name);
      this.clean();
      this.addCheckedTransparent(this.codes[S2].name);
      return this.codes[S2];
    } else {
      this.addMes(
        "the payment system was not found",
        "colorInvalid",
        "bgInvalid",
      );
      this.clean();
      return false;
    }
  }

  addMes(text, cssClass, bgInput) {
    this.mesText.textContent = text;
    this.mesText.classList.add(cssClass);
    this.mes.classList.remove("d_none");
    this.input.classList.add(bgInput);
  }

  removeMes() {
    this.mesText.textContent = "";
    this.mesText.className = "text";
    this.mes.className = "mes d_none";
    this.input.className = "input";
  }

  addCheckedTransparent(shortName) {
    this.widgetList.querySelector(`.${shortName}`).classList.add("checked");
    this.widgetList.querySelectorAll(".widget__item").forEach((e) => {
      e.classList.add("transparent");
    });
  }

  clean() {
    this.widgetList.querySelectorAll(".widget__item").forEach((e) => {
      e.classList.remove("checked", "transparent");
    });
  }

  isValid(prm) {
    let cc = prm; //this.input.value;
    if (cc[0] > 0) {
      {
        console.log(cc);
        return (
          /^\d+$/.test(cc) &&
          cc
            .split("")
            .reverse()
            .reduce(function (sum, d, n) {
              return +sum + (n % 2 ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][+d] : +d);
            }, 0) %
            10 ==
            0
        );
      }
    } else {
      return false;
    }
  }
}
