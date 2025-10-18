/*
American Express	34, 37	15
Diners Club - Carte Blanche	300, 301, 302, 303, 304, 305	14
Diners Club - International	36	14
------Diners Club - USA & Canada	54	16    мастеркард ??? хз
Discover	6011, 622126 to 622925, 644, 645, 646, 647, 648, 649, 65	16-19
-------InstaPayment	637, 638, 639	16
JCB	3528 to 3589	16-19
-------Maestro	5018, 5020, 5038, 5893, 6304, 6759, 6761, 6762, 6763	16-19
MasterCard	51, 52, 53, 54, 55, 222100-272099	16
Visa	4	13-16-19  визу объединяем
Visa Electron	4026, 417500, 4508, 4844, 4913, 4917	16
*/
const codes = {
  34: {
    starts: 34,
    name: "amex",
    fullName: "American Express",
    length: 15,
  },
  37: {
    starts: 37,
    name: "amex",
    fullName: "American Express",
    length: 15,
  },

  30: {
    starts: 30,
    name: "diners",
    fullName: "Dinners Club",
    length: 14,
  },
  36: {
    starts: 36,
    name: "diners",
    fullName: "Dinners Club",
    length: 14,
  },
  38: {
    starts: 38,
    name: "diners",
    fullName: "Dinners Club",
    length: 14,
  },
  39: {
    starts: 39,
    name: "diners",
    fullName: "Dinners Club",
    length: 14,
  },

  60: {
    starts: 60,
    name: "discover",
    fullName: "Discover",
    length: 16,
  },
  62: {
    starts: 62,
    name: "discover",
    fullName: "Discover",
    length: 16,
  },
  64: {
    starts: 64,
    name: "discover",
    fullName: "Discover",
    length: 16,
  },
  65: {
    starts: 65,
    name: "discover",
    fullName: "Discover",
    length: 16,
  },
  35: {
    starts: 35,
    name: "jcb",
    fullName: "JCB",
    length: 16,
  },
  51: {
    starts: 51,
    name: "mastercard",
    fullName: "MasterCard",
    length: 16,
  },
  52: {
    starts: 52,
    name: "mastercard",
    fullName: "MasterCard",
    length: 16,
  },
  53: {
    starts: 53,
    name: "mastercard",
    fullName: "MasterCard",
    length: 16,
  },
  54: {
    starts: 54,
    name: "mastercard",
    fullName: "MasterCard",
    length: 16,
  },
  55: {
    starts: 55,
    name: "mastercard",
    fullName: "MasterCard",
    length: 16,
  },
  2: {
    starts: 2,
    name: "mir",
    fullName: "МИР",
    length: 16,
  },
  4: {
    starts: 4,
    name: "visa",
    fullName: "Visa",
    length: 16,
  },
};

export default codes;
