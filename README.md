<div align="center">

<img src="https://img.shields.io/badge/Crunchyroll-F47521?style=for-the-badge&logo=crunchyroll&logoColor=white" alt="Crunchyroll" height="40"/>

# Crunchyroll Language Filter

**Filter anime by audio language — see only the dubs you want.**

[![License](https://img.shields.io/github/license/Spooonky/CrunchyRoll-Language-Filter?style=flat-square)](LICENSE)
[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-compatible-green?style=flat-square&logo=tampermonkey)](https://www.tampermonkey.net/)
[![Install](https://img.shields.io/badge/Install-Userscript-blue?style=flat-square)](https://github.com/Spooonky/CrunchyRoll-Language-Filter/raw/main/crunchyroll-language-filter.user.js)

**[Deutsch](#deutsch)** | **[English](#english)**

</div>

---

## English

Filter anime on Crunchyroll by audio language (dub).
Only anime with the selected language (e.g. German) will be shown.

### Installation

#### 1. Install Tampermonkey

Tampermonkey is a browser extension that runs userscripts.

- **Chrome:** [Tampermonkey on Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Firefox:** [Tampermonkey for Firefox](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)
- **Edge:** [Tampermonkey for Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)

#### 2. Install the Userscript

**One-click install:**

[![Install with Tampermonkey](https://img.shields.io/badge/Install-Tampermonkey-green?style=for-the-badge&logo=tampermonkey)](https://github.com/Spooonky/CrunchyRoll-Language-Filter/raw/main/crunchyroll-language-filter.user.js)

> Click the button above. Tampermonkey will open automatically — click **"Install"**.

**Manual install:**
1. Click the Tampermonkey icon in your browser → **"Create a new script"**
2. Delete the content and paste the entire code from `crunchyroll-language-filter.user.js`
3. Save with **Ctrl+S**

#### Updates

The script updates automatically via Tampermonkey. When a new version is pushed to this repository, Tampermonkey will detect the version change and prompt you to update (check interval is configurable in Tampermonkey settings).

#### 3. Usage

1. Open [Crunchyroll](https://www.crunchyroll.com/) and go to the **Browse** page
2. Next to the "Newest" and "Filter" buttons, a new **language dropdown** will appear
3. Select your desired audio language (e.g. **Deutsch**)
4. The page reloads and shows only anime with that dub

To disable the filter, select **"Alle"** (All) in the dropdown.

### FAQ

**Where is the dropdown?**
On the Browse page, in the bar next to "Newest" and "Filter". If it doesn't appear there, a floating widget will show up in the top right corner.

**The filter doesn't work — what should I do?**
- Make sure Tampermonkey is enabled (the icon in your browser should be active)
- Hard refresh the page (Ctrl+Shift+R)
- Check that the script is marked as "enabled" in Tampermonkey

**Can I filter by subtitles?**
No, currently only audio language (dub) filtering is supported.

---

## Deutsch

Filtert Anime auf Crunchyroll nach Audio-Sprache (Synchronisation).
Nur Anime mit der gewählten Sprache (z.B. Deutsch) werden angezeigt.

### Installation

#### 1. Tampermonkey installieren

Tampermonkey ist eine Browser-Erweiterung, die Userscripts ausführt.

- **Chrome:** [Tampermonkey im Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Firefox:** [Tampermonkey für Firefox](https://addons.mozilla.org/de/firefox/addon/tampermonkey/)
- **Edge:** [Tampermonkey für Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)

Klicke auf den Link für deinen Browser und installiere die Erweiterung.

#### 2. Userscript installieren

**Ein-Klick-Installation:**

[![Mit Tampermonkey installieren](https://img.shields.io/badge/Installieren-Tampermonkey-green?style=for-the-badge&logo=tampermonkey)](https://github.com/Spooonky/CrunchyRoll-Language-Filter/raw/main/crunchyroll-language-filter.user.js)

> Klicke auf den Button oben. Tampermonkey öffnet automatisch ein Fenster — klicke auf **"Installieren"**.

**Manuelle Installation:**
1. Klicke auf das Tampermonkey-Icon in deinem Browser → **"Neues Skript erstellen"**
2. Lösche den Inhalt und kopiere den gesamten Code aus `crunchyroll-language-filter.user.js` hinein
3. Speichere mit **Strg+S**

#### Updates

Das Script aktualisiert sich automatisch über Tampermonkey. Wenn eine neue Version in dieses Repository gepusht wird, erkennt Tampermonkey die Versionsänderung und bietet das Update an (das Prüfintervall ist in den Tampermonkey-Einstellungen konfigurierbar).

#### 3. Benutzen

1. Öffne [Crunchyroll](https://www.crunchyroll.com/) und gehe zur **Browse**-Seite
2. Neben den Buttons "Neuste" und "Filter" erscheint ein neues **Sprach-Dropdown**
3. Wähle deine gewünschte Audio-Sprache (z.B. **Deutsch**)
4. Die Seite lädt neu und zeigt nur noch Anime mit dieser Synchronisation

Um den Filter zu deaktivieren, wähle **"Alle"** im Dropdown.

### FAQ

**Wo finde ich das Dropdown?**
Auf der Browse-Seite, in der Leiste neben "Neuste" und "Filter". Falls es dort nicht erscheint, wird es als schwebendes Element oben rechts angezeigt.

**Der Filter funktioniert nicht — was tun?**
- Stelle sicher, dass Tampermonkey aktiviert ist (Icon im Browser sollte aktiv sein)
- Lade die Seite komplett neu (Strg+Shift+R)
- Prüfe, ob das Script in Tampermonkey als "aktiviert" markiert ist

**Kann ich nach Untertiteln filtern?**
Nein, aktuell wird nur nach Audio-Sprache (Synchronisation/Dub) gefiltert.
