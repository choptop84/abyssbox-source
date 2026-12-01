// Copyright (C) 2020 John Nesky, distributed under the MIT license.

import { HTML } from "imperative-html/dist/esm/elements-strict";
import { Prompt } from "./Prompt";
import { SongDocument } from "./SongDocument";

import { ColorConfig } from "./ColorConfig";

import {CustomThemeBases} from "./CustomThemeBases"

import { ChangeSongTheme } from "./changes"
import { ThemeElement } from "./ThemePrompt";

//namespace beepbox {
const {button, div, h2, option, select} = HTML;



export class SetThemePrompt implements Prompt {

	private themeData: ThemeElement = new ThemeElement(this._doc);
	
// theme option format:
//		option({value:"the theme name from ColorConfig.ts"}, "Whatever you want it to be called"),
		public readonly _themeSelect: HTMLSelectElement = select({ style: "width: 100%;", id:"themeSelect" },
			option({value:"none"}, "None"),
			this.themeData._themeOptions,
		);

	private readonly _cancelButton: HTMLButtonElement = button({ class: "cancelButton" });
	private readonly _okayButton: HTMLButtonElement = button({ class: "okayButton", style: "width:45%;" }, "Okay");

	private readonly lastTheme: string | null = this._doc.song.setSongTheme;

	//private readonly _useColorFomula: HTMLInputElement = input({ type:""});

	public readonly container: HTMLDivElement = div({ class: "prompt noSelection",  id: "themeContainerPrompt", style: "width: 220px;" },
		div({class:"promptTitle"}, h2({class:"songThemeExt",style:"text-align: inherit;"}, ""), h2({class:"songThemeTitle",style:"margin-bottom: 0.5em;"},"Set Theme for Song")),
		div({style:"text-align: left; margin: 0.5em 0;"},"Using this, you can set the theme for this song specifically, going to a different song will have it load your regular theme!"),
		div({ style: "display: flex; flex-direction: row; align-items: center; height: 2em; justify-content: flex-end;" },
			div({ class: "selectContainer", style: "width: 100%;" }, this._themeSelect),
		),
		div({ style: "display: flex; flex-direction: row-reverse; justify-content: space-between;" },
			this._okayButton,
		),
		this._cancelButton,
	);


	constructor(private _doc: SongDocument) {
		if (this.lastTheme != null) {
			this._themeSelect.value = this.lastTheme;
		}
		this._okayButton.addEventListener("click", this._saveChanges);
		this._cancelButton.addEventListener("click", this._close);
		this.container.addEventListener("keydown", this._whenKeyPressed);
		this._themeSelect.addEventListener("change", this._previewTheme);

		this.themeData._customThemeOption.style.display = "none";

		//this._useColorFomula.addEventListener("change", this._whenColorFormula);
	}




	/*private _close = (): void => { // theme events begin
		if (this.lastTheme != null) {
			ColorConfig.setTheme(this.lastTheme);
		} else {
			ColorConfig.setTheme("dark classic");
		}
		this._doc.undo();
	} */

	private _whenKeyPressed = (event: KeyboardEvent): void => {
		if ((<Element>event.target).tagName != "BUTTON" && event.keyCode == 13) { // Enter key
			this._saveChanges();
		}
	}

	private _saveChanges = (): void => {
		this._doc.prompt = null;
		this._doc.record(new ChangeSongTheme(this._doc, this._doc.song.setSongTheme, this._themeSelect.value), true);
	}

	private _previewTheme = (): void => {
		if (this._themeSelect.value != "none") {
			ColorConfig.setTheme(this._themeSelect.value);
			
			CustomThemeBases.setFont("none");
			CustomThemeBases.setBackground("none");
			CustomThemeBases.setBorder("none");
			CustomThemeBases.setIcons("none");
			CustomThemeBases.setCursor("none");
			this._doc.notifier.changed();	
		} else {
			ColorConfig.setTheme(this._doc.prefs.colorTheme);
			if (this._doc.prefs.colorTheme != "custom") {
				CustomThemeBases.setFont("none");
				CustomThemeBases.setBackground("none");
				CustomThemeBases.setBorder("none");
				CustomThemeBases.setIcons("none");
				CustomThemeBases.setCursor("none");
			} else {
				const localFont = window.localStorage.getItem("customFontName") || "none";
				const localBG = window.localStorage.getItem("backgroundName") || "none";
				const localBorder = window.localStorage.getItem("customBorderName") || "none";
				const localIcons = window.localStorage.getItem("customIconsName") || "none";
				const localCursor = window.localStorage.getItem("customCursorName") || "none";
				CustomThemeBases.setFont(localFont);
				CustomThemeBases.setBackground(localBG);
				CustomThemeBases.setBackground(localIcons);
				CustomThemeBases.setBorder(localBorder);
				CustomThemeBases.setCursor(localCursor);
			}
			this._doc.notifier.changed();	
		}
	}

	private _close = (): void => { 
			this._doc.prompt = null;
			if (this.lastTheme != null) {
				ColorConfig.setTheme(this.lastTheme);
				this._doc.record(new ChangeSongTheme(this._doc, this._doc.song.setSongTheme, this.lastTheme), true);
			} else {
				ColorConfig.setTheme(this._doc.prefs.colorTheme);
				this._doc.record(new ChangeSongTheme(this._doc, this._doc.song.setSongTheme, "none"), true);
			}
			
	}
	public cleanUp = (): void => {
		this._okayButton.removeEventListener("click", this._close);
		this._cancelButton.removeEventListener("click", this._close);
		// this.container.removeEventListener("keydown", this._whenKeyPressed);
	}
} 
