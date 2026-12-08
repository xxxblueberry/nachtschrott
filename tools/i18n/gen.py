# Erzeugt src/i18n-de-en.js aus tools/i18n/dict.py (Deutsch → Englisch). Aufruf: python3 tools/i18n/gen.py
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
from dict import D, SOFT_DE
root = os.path.dirname(os.path.dirname(here))
js = "// Deutsch → Englisch für ältere Spieltexte (wird im DOM angewendet, Zahlen als #)\nconst I18N_DE_EN = " + json.dumps(D, ensure_ascii=False, indent=0) + ";\n// Sanftere deutsche Anzeigenamen (interne Namen bleiben gleich)\nconst I18N_SOFT_DE = " + json.dumps(SOFT_DE, ensure_ascii=False) + ";\n"
open(os.path.join(root, "src", "i18n-de-en.js"), "w", encoding="utf-8").write(js)
print(len(D), "Einträge")
