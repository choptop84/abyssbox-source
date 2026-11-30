// Copyright (C) 2020 John Nesky, distributed under the MIT license.

import { HTML } from "imperative-html/dist/esm/elements-strict";
import { Prompt } from "./Prompt";
import { SongDocument } from "./SongDocument";

import { ColorConfig } from "./ColorConfig";

import {CustomThemeBases} from "./CustomThemeBases"

//namespace beepbox {
const {button, div, h2, option, select, optgroup} = HTML;

export class ThemeElement {
// theme option format:
//		option({value:"the theme name from ColorConfig.ts"}, "Whatever you want it to be called"),
		public readonly _themeSelect: HTMLSelectElement = select({ style: "width: 100%;", id:"themeSelect" },
		/*optgroup({ label: "AbyssBox Themes" },
			option({ value: "AbyssBox Classic"}, "AbyssBox Classic"),
			option({ value: "AbyssBox Competitive"}, "AbyssBox Competitive"),
			option({ value: "AbyssBox Light"}, "AbyssBox Light"),
			option({ value: "AbyssBox Piano"}, "AbyssBox Piano [!]"),
			option({ value: "AbyssBox 0.8"}, "AbyssBox 0.8"),
			option({ value: "AbyssBoxSimpleLight"}, "AbyssBox Light (Simple)"),
			option({ value: "AbyssBoxSimpleCompetitive"}, "AbyssBox Competitive (Simple)"),
			option({ value: "AbyssBoxSimplePiano"}, "AbyssBox Piano (Simple) [!]"),
			option({ value: "AbyssBox Comp simple"}, "AbyssBox Competitive (simple)"),
			option({ value: "AbyssBox Light simple"}, "AbyssBox Light (simple)"),
			option({ value: "AbyssBox Piano simple"}, "AbyssBox Piano (simple)"),
			option({ value: "Half-Life"}, "Half-Life"),
			option({ value: "Half-Life: Source"}, "Half-Life: Source"),
			option({ value: "Doom 1993"}, "Doom 1993"),
			option({ value: "Undertale"}, "Undertale"),
			option({ value: "Yume Nikki"}, "Yume Nikki [!]"),
			option({ value: "Scratch"}, "Scratch"),
			option({ value: "Scratch Addons"}, "Scratch Addons"),
			option({ value: "Windows Xp"}, "Windows Xp"),
			option({ value: "Frutiger Aero"}, "Frutiger Aero"),
			option({ value: "Frutiger Aero Night"}, "Frutiger Aero Night"),
			option({ value: "Skeuomorphic"}, "Skeuomorphic/Early 2000's (LeoV)"),
			option({ value: "woodland"}, "Woodland"),
			option({ value: "corporate dark"}, "Corporate Dark"),
			option({ value: "corporate light"}, "Corporate Light"),
			option({ value: "Glyde"}, "Glyde"),
			option({ value: "starry studio"}, "Starry Studio"),
			option({ value: "Terminal 2.0 (AB)"}, "Terminal 2.0 (AB)"),
			option({ value: "Slushie"}, "Slushie"),
			option({ value: "Slushie Pixel"}, "Slushie 2"),
			option({ value: "BeepBox Pixel" }, "BeepBox Pixel"),
			option({ value: "forest 2" }, "Forest 2"),
			option({ value: "canyon 2" }, "Canyon 2"),
			option({ value: "Nebula 2" }, "Nebula 2"),
			option({ value: "Ghost House" }, "Ghost House"),
			option({ value: "Ghost House 2" }, "Ghost House 2"),
		),
		optgroup({ label: "BeepBox Themes" },
			option({ value: "dark classic" }, "BeepBox Dark"),
			option({ value: "light classic" }, "BeepBox Light"),
			option({ value: "dark competition" }, "BeepBox Competition Dark"),
		),
		optgroup({ label: "JummBox Themes" },
			option({ value: "jummbox classic" }, "JummBox Dark"),
			option({ value: "jummbox light" }, "JummBox Light"),
			option({ value: "forest" }, "Forest"),
			option({ value: "canyon" }, "Canyon"),
			option({ value: "midnight" }, "Midnight"),
			option({ value: "beachcombing" }, "Beachcombing"),
			option({ value: "violet verdant" }, "Violet Verdant"),
			option({ value: "sunset" }, "Sunset"),
			option({ value: "autumn" }, "Autumn"),
			option({ value: "fruit" }, "Shadowfruit"),
			option({ value: "toxic" }, "Toxic"),
			option({ value: "roe" }, "Roe"),
			option({ value: "moonlight" }, "Moonlight"),
			option({ value: "portal" }, "Portal"),
			option({ value: "fusion" }, "Fusion"),
			option({ value: "inverse" }, "Inverse"),
			option({ value: "nebula" }, "Nebula"),
			option({ value: "roe light" }, "Roe Light"),
			option({ value: "amoled dark" }, "High Contrast Dark"),
			option({ value: "energized" }, "Energized"),
			option({ value: "neapolitan" }, "Neapolitan"),
			option({ value: "mono" }, "Poly"),
			option({ value: "blutonium" }, "Blutonium"),
		),
		optgroup({ label: "ModBox Themes" },
			option({ value: "modbox classic" }, "Modbox"),
			option({ value: "modbox 2" }, "Modbox 2.0"),
			option({ value: "modbox artic" }, "Artic"),
			option({ value: "modbox cinnamon" }, "Cinnamon Roll [!]"),
			option({ value: "modbox ocean" }, "Ocean"),
			option({ value: "modbox rainbow" }, "Rainbow [!]"),
			option({ value: "modbox float" }, "Float [!]"),	
			option({ value: "modbox windows" }, "Windows"),
			option({ value: "modbox grassland" }, "Grassland"),
			option({ value: "modbox dessert" }, "Dessert"),
			option({ value: "modbox kahoot" }, "Kahootiest"),
			option({ value: "modbox bitbeam" }, "Beam to the Bit [!]"),
			option({ value: "modbox egg" }, "Pretty Egg"), 
			option({ value: "modbox pony" }, "Poniryoshka"), 
			option({ value: "modbox gameboy" }, "Gameboy [!]"),	
			option({ value: "modbox woodkid" }, "Woodkid [!]"),	
			option({ value: "modbox midnight" }, "Midnight [!]"),	
			option({ value: "modbox snedbox" }, "Snedbox"),
			option({ value: "modbox unnamed" }, "unnamed [!]"),
			option({ value: "modbox piano" }, "Piano [!]"),
			option({ value: "modbox halloween" }, "Halloween [!]"),
			option({ value: "modbox frozen" }, "FrozenOver❄️ [!]"),
		),
		optgroup({ label: "ShitBox Themes" }, 
			option({ value: "shitbox 1.0" }, "Shitbox 1.0"),
			option({ value: "shitbox 2.0" }, "Shitbox 2.0"),
			option({ value: "shitbox 3.0" }, "Shitbox 3.0/shitbox4"),
			option({ value: "shitbox ModBox 2.0" }, "Shitbox ModBox 2.0"),
			option({ value: "shitbox Realm" }, "Shitbox Realm [!]"),
		),
		optgroup({ label: "Nepbox Themes" }, 
			option({ value: "nepbox" }, "Nepbox"),
			option({ value: "nepbox laffey" }, "Laffey"),
			option({ value: "nepbox snedbox" }, "Snedbox (Nb) [!]"),
			option({ value: "nepbox piano" }, "Piano (Nb) [!]"),
		),
		optgroup({ label: "Mod Default Themes" },
			option({ value: "sandbox classic" }, "Sandbox"),
			option({ value: "harrybox" }, "Haileybox"),
			option({ value: "brucebox" }, "Brucebox"),
			option({ value: "nerdbox" }, "NerdBox"),
			option({ value: "zefbox" }, "Zefbox"),
			option({ value: "cardboardbox classic" }, "Cardboardbox"),
			option({ value: "blubox classic" }, "Blubox"),
			option({ value: "dogebox classic" }, "Dogebox"),
			option({ value: "dogebox dark" }, "Way too Dark (DB)/TOO DARK(BluB)"),
			option({ value: "wackybox" }, "Wackybox"),
			// for some reason the todbox theme isn't looping properly. also the "todbox" theme is just old beepbox
			// option({ value: "todbox classic" }, "Todbox"),
			option({ value: "todbox dark mode" }, "Todbox Dark Mode"),
			option({ value: "mainbox 1.0" }, "Mainbox"),
			option({ value: "microbox" }, "MicroBox"),
			option({ value: "paandorasbox" }, "PaandorasBox"),
			option({ value: "foxbox" }, "FoxBox"),
			option({ value: "midbox" }, "Midbox"),
			option({ value: "gold light" }, "Gold Light"),
			option({ value: "dogebox2" }, "Dogebox2"),
			option({ value: "WeebBox"}, "WeebBox"),
			option({ value: "BoxBeep Dark" }, "BoxBeep Dark"),
			option({ value: "BoxBeep light"}, "BoxBeep Light"),
			option({ value: "birdbox dark" }, "BirdBox Dark"),
			option({ value: "birdbox light"}, "BirdBox Light"),
			option({ value: "ultrabox dark"}, "UltraBox"),
			option({ value: "slarmoosbox"}, "Slarmoo's Box"),
			option({ value: "lemmbox dark"}, "LemmBox Dark"),
		),
		optgroup({ label: "Miscellaneous Themes" },
		option({ value: "azur lane" }, "Azur Lane"),
		option({ value: "AWeebyssBox"}, "AWeebyssBox"),
		option({ value: "Deuteranopia"}, "Deuteranopia"),
		option({ value: "Protanopia"}, "Protanopia"),
		option({ value: "Tritanopia"}, "Tritanopia"),
		option({ value: "2012 Video Tutorial"}, "2012 Video Tutorial"),
		option({ value: "I am on fire"}, "I am on fire"),
		option({ value: "custom" }, "Custom")
		),*/
);
	public readonly lastTheme: string | null = window.localStorage.getItem("colorTheme")

	//private readonly _useColorFomula: HTMLInputElement = input({ type:""});

	constructor(private _doc: SongDocument) {
		if (this.lastTheme != null) {
			this._themeSelect.value = this.lastTheme;
		}
		this._themeSelect.addEventListener("change", this._previewTheme);
		//this._useColorFomula.addEventListener("change", this._whenColorFormula);
		this.generateThemeList();
	}

	private async getThemeJson() {
		const url = await fetch("./theme-data/themes.json");
        try {
			const result = await url.json();
			return result;
		} catch (error) {
			console.error(error.message);
		}
    }

	private async generateThemeList() {
		const themeJson = await this.getThemeJson();
		let optList:Array<String> = [];
		for(var i = 0; i < Object.keys(themeJson).length; i++) { 
			let curVar = themeJson[Object.keys(themeJson)[i]];
			if (!optList.includes(curVar[1])) {
				console.log("optList: "+optList);
				console.log("curVar: "+ curVar[1]);
				optList.push(curVar[1]);
			}
		}
		//for (var i = 0; i < optList.length; i++) { // Append said optGroups
		//	this._themeSelect.appendChild(optgroup({ label: optList[i], id: optList[i] }));
		//}
	}

	/*private _close = (): void => { // theme events begin
		if (this.lastTheme != null) {
			ColorConfig.setTheme(this.lastTheme);
		} else {
			ColorConfig.setTheme("dark classic");
		}
		this._doc.undo();
	} */

	private _previewTheme = (): void => {
		ColorConfig.setTheme(this._themeSelect.value);
		const localFont = window.localStorage.getItem("customFontName") || "none";
		CustomThemeBases.setFont(localFont);
		if (this._themeSelect.value != "custom") {
			CustomThemeBases.setBackground("none");
			CustomThemeBases.setBorder("none");
			CustomThemeBases.setIcons("none");
			CustomThemeBases.setCursor("none");
		} else {
			const localBG = window.localStorage.getItem("backgroundName") || "none";
			const localBorder = window.localStorage.getItem("customBorderName") || "none";
			const localIcons = window.localStorage.getItem("customIconsName") || "none";
			const localCursor = window.localStorage.getItem("customCursorName") || "none";
			CustomThemeBases.setBackground(localBG);
			CustomThemeBases.setBackground(localIcons);
			CustomThemeBases.setBorder(localBorder);
			CustomThemeBases.setCursor(localCursor);
		}
		this._doc.notifier.changed();	
	}
} 

export class ThemePrompt implements Prompt {

	public readonly themeData:ThemeElement = new ThemeElement(this._doc);

	public readonly _cancelButton: HTMLButtonElement = button({ class: "cancelButton" });
	public readonly _okayButton: HTMLButtonElement = button({ class: "okayButton", style: "width:45%;" }, "Okay");

	public readonly container: HTMLDivElement = div({ class: "prompt noSelection",  id: "themeContainerPrompt", style: "width: 220px;" },
		div({class:"promptTitle"}, h2({class:"themeExt",style:"text-align: inherit;"}, ""), h2({class:"themeTitle",style:"margin-bottom: 0.5em;"},"Set Theme")),
		div({ style: "display: flex; flex-direction: row; align-items: center; height: 2em; justify-content: flex-end;" },
			div({ class: "selectContainer", style: "width: 100%;" }, this.themeData._themeSelect),
		),
		div({ style: "display: flex; flex-direction: row-reverse; justify-content: space-between;" },
			this._okayButton,
		),
		this._cancelButton,
	);

	constructor(private _doc: SongDocument) {
		this._okayButton.addEventListener("click", this._saveChanges);
		this._cancelButton.addEventListener("click", this._close);
		this.container.addEventListener("keydown", this._whenKeyPressed);
	}

	private _whenKeyPressed = (event: KeyboardEvent): void => {
		if ((<Element>event.target).tagName != "BUTTON" && event.keyCode == 13) { // Enter key
			this._saveChanges();
		}
	}

	private _saveChanges = (): void => {
		this._doc.prompt = null;
		this._doc.prefs.colorTheme = this.themeData._themeSelect.value;
		this._doc.undo();
	}

	private _close = (): void => { 
		if (this.themeData.lastTheme == this.themeData._themeSelect.value) {
				if (this.themeData.lastTheme != null) {
					ColorConfig.setTheme(this.themeData.lastTheme);
				} else {
					ColorConfig.setTheme("AbyssBox Classic");
				}
			}
			this._doc.undo();
	}
	public cleanUp = (): void => {
		this._okayButton.removeEventListener("click", this._close);
		this._cancelButton.removeEventListener("click", this._close);
		// this.container.removeEventListener("keydown", this._whenKeyPressed);
	}
}