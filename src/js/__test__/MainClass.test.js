/**
 * @jest-environment jsdom
 */

import { MainDriver, MakeEvents } from "../MainClass";
import { codes } from "../cardsObj";

// document.body.innerHTML = '<div class="validator"></div>';
// const appController = new MainDriver();

// test('Инстанс класса должен содержать корректные свойства', () => {
//   appController.init(document.querySelector('.validator'));
//   expect(appController.widget).toBeInstanceOf(WidgetStartPage);
//   expect(appController.handler).toBeInstanceOf(RedrowHandler);
// });

document.body.innerHTML = '<div class="validator"></div>';
//const widget = new MainDriver();
const widget = new MainDriver(document.querySelector(".validator"));
//widget.drawUI();
const handler = new MakeEvents(widget.container, codes);

test("Метод addMes должен сгенерировать сообщение по переданным параметрам", () => {
  handler.addMes("Тестовое сообщение", "colorValid", "bgValid");
  expect(handler.mesText.textContent).toBe("Тестовое сообщение");
  expect(handler.mesText.className).toBe("text colorValid");
  expect(handler.mes.className).toBe("mes");
  expect(handler.input.className).toBe("input bgValid");
});

test("Метод removeMes должен удалить сообщение", () => {
  handler.removeMes();
  expect(handler.mesText.textContent).toBe("");
  expect(handler.mesText.className).toBe("text");
  expect(handler.mes.className).toBe("mes d_none");
  expect(handler.input.className).toBe("input");
});

test("Метод addCheckedTransparent добавляет классы checked и transparent", () => {
  handler.addCheckedTransparent("visa");
  expect(document.querySelector(".visa").className).toBe(
    "widget__item visa checked transparent",
  );
  expect(document.querySelector(".mastercard").className).toBe(
    "widget__item mastercard transparent",
  );
  expect(document.querySelector(".mir").className).toBe(
    "widget__item mir transparent",
  );
  expect(document.querySelector(".diners").className).toBe(
    "widget__item diners transparent",
  );
});

test("Метод clean удаляет классы checked и transparent", () => {
  handler.clean();
  expect(document.querySelector(".visa").className).toBe("widget__item visa");
  expect(document.querySelector(".mastercard").className).toBe(
    "widget__item mastercard",
  );
  expect(document.querySelector(".mir").className).toBe("widget__item mir");
  expect(document.querySelector(".diners").className).toBe(
    "widget__item diners",
  );
});

describe("Метод isValid должен проверять переданное значение по алгоритму Луна корректно", () => {
  test.each([
    ["Тест 1", "4716983987165598", true],
    ["Тест 2", "4225414378713780418", true],
    ["Тест 3", "36865410416253", true],
    ["Тест 4", "5018024188093453", true],
    ["Тест 5", "2222222222222222222", false],
    ["Тест 6", "", false],
    ["Тест 7", "0000000000000000", false],
    ["Тест 8", "0", false],
    ["Тест 9", NaN, false],
  ])("Должен быть %s", (_, input, expected) => {
    expect(handler.isValid(input)).toBe(expected);
  });
});
