import test from "node:test";
import assert from "node:assert/strict";
import { getCopy, resolveLocale } from "../src/i18n/index.ts";

test("la ruta localizada prevalece sobre el idioma guardado y el del navegador", () => {
  assert.equal(
    resolveLocale({ pathname: "/fr/", savedLanguage: "es", languages: ["de-DE"] }),
    "fr"
  );
});

test("el idioma guardado prevalece sobre los idiomas del navegador", () => {
  assert.equal(
    resolveLocale({ pathname: "/", savedLanguage: "pt-BR", languages: ["de-DE"] }),
    "pt-BR"
  );
});

test("reconoce variantes regionales del idioma del navegador", () => {
  assert.equal(
    resolveLocale({ pathname: "/", savedLanguage: null, languages: ["pt-BR", "en-US"] }),
    "pt-BR"
  );
});

test("los diccionarios incompletos caen a inglés clave por clave", () => {
  assert.equal(getCopy("fr").hero.titleLine1, getCopy("en").hero.titleLine1);
});

test("el diccionario español mantiene el titular fuente", () => {
  assert.equal(getCopy("es").hero.titleLine1, "Toda tu biblioteca de PC,");
});
