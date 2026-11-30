import { Config } from "../synth/SynthConfig";
import { EditorConfig, isMobile } from "./EditorConfig";
import { SongDocument } from "./SongDocument";
import { Prompt } from "./Prompt";
import { HTML } from "imperative-html/dist/esm/elements-strict";
import { ColorConfig } from "./ColorConfig";
import { KeyboardLayout } from "./KeyboardLayout";
import { Piano } from "./Piano";
import { Layout } from "./Layout";
import { ThemeElement } from "./ThemePrompt";
import { LayoutElement } from "./LayoutPrompt";
import { FontElements } from "./CustomFontPrompt";
import { CustomThemeBases } from "./CustomThemeBases";

const { button, label, div, h2, h3, input, select, option } = HTML;

function buildOptions(menu: HTMLSelectElement, items: ReadonlyArray<string | number>): HTMLSelectElement {
	for (let index: number = 0; index < items.length; index++) {
		menu.appendChild(option({ value: index }, items[index]));
	}
	return menu;
}

export class PreferencesPrompt implements Prompt {
	private readonly _showFifth: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _showThird: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _advancedColorScheme: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _notesFlashWhenPlayed: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _frostedGlassBackground: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _showChannels: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _showInstrumentScrollbars: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _instrumentCopyPaste: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _instrumentImportExport: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _instrumentButtonsAtTop: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _showLetters: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _displayVolumeBar: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _showOscilloscope: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _showSampleLoadingStatus: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _showDescription: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _showMobileShortcuts: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _oldModNotes: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _collapsibleEffects: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _instSettingTabs: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _prefsDropdown: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });

	private readonly _autoPlay: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _autoFollow: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _enableNotePreview: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _notesOutsideScale: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _alwaysFineNoteVol: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _showScrollBar: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _enableChannelMuting: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _displayBrowserUrl: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _removeWhitespace: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _closePromptByClickoff: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });

	private readonly _defaultScaleSelect: HTMLSelectElement = buildOptions(select({ style: "width: 100%;" } ), Config.scales.map(scale => scale.name));

    public readonly themeData:ThemeElement = new ThemeElement(this._doc);
    public readonly layoutData:LayoutElement = new LayoutElement();
	public readonly fontData:FontElements = new FontElements(this._doc);

    private readonly _keyboardMode: HTMLSelectElement = select({ style: "width: 100%;" },
        option({ value: "useCapsLockForNotes" }, "use caps lock to play notes"),
        option({ value: "pressControlForShortcuts" }, "press " + EditorConfig.ctrlName + " for shortcuts"),
    );
    private readonly _keyboardLayout: HTMLSelectElement = select({ style: "width: 100%;" },
        option({ value: "wickiHayden" }, "Wicki-Hayden"),
        option({ value: "songScale" }, "selected song scale"),
        option({ value: "pianoAtC" }, "piano starting at C :)"),
        option({ value: "pianoAtA" }, "piano starting at A :("),
        option({ value: "pianoTransposingC" }, "piano transposing C :) to song key"),
        option({ value: "pianoTransposingA" }, "piano transposing A :( to song key"),
    );
    private readonly _bassOffset: HTMLSelectElement = select({ style: "width: 100%;" },
        option({ value: "0" }, "disabled"),
        option({ value: "-1" }, "before"),
        option({ value: "1" }, "after"),
    );
    private readonly _keyboardLayoutPreview: HTMLDivElement = div({ style: "display: grid; row-gap: 4px; margin: 4px auto; font-size: 10px;" });
    private readonly _enableMidi: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
    private readonly _showRecordButton: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
    private readonly _snapRecordedNotesToRhythm: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
    private readonly _ignorePerformedNotesNotInScale: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
    private readonly _metronomeCountIn: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });
	private readonly _metronomeWhileRecording: HTMLInputElement = input({ class: "promptCheckbox", type: "checkbox" });

    private readonly _shortenerStrategySelect: HTMLSelectElement = select({ style: "width: 100%;" },
        option({ value: "wackybox" }, "wackybox.org"),
        option({ value: "isgd" }, "is.gd"),
	);

	private readonly _fileAreaButton: HTMLButtonElement = button({ class: "no-underline" }, "File");
	private readonly _audioAreaButton: HTMLButtonElement = button({ class: "no-underline" }, "Audio");
	private readonly _appearanceAreaButton: HTMLButtonElement = button({ class: "no-underline"}, "Appearance");
	private readonly _inputAreaButton: HTMLButtonElement = button({ class: "no-underline last-button" }, "Input");
	private readonly _tabContainer: HTMLDivElement = div({ class: "instrument-bar", style: "justify-content: center; width: 100%;" },
		this._fileAreaButton,
		this._audioAreaButton,
		this._appearanceAreaButton,
		this._inputAreaButton,
	);

	private readonly _autoPlayRow: HTMLDivElement = div(
		label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
			"Auto-play on load:",
			this._autoPlay,
		),
	);

	private readonly _fileArea: HTMLDivElement = div({ style: "overflow-y: visible; overflow-x: hidden;" },
		div({ style: "text-align: left;" },
			h3("URL"),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable song data in URL:",
				this._displayBrowserUrl,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Song URL shortener:",
				div({ class: "selectContainer", style: `width:50%; text-align: right;` }, this._shortenerStrategySelect),
			),
			h3("Export"),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Remove whitespace characters in json export:",
				this._removeWhitespace,
			),
		)
	);

	private readonly _audioArea: HTMLDivElement = div({ style: "display: none; overflow-y: visible; overflow-x: hidden;" },
		div({ style: "text-align: left;" },
			h3("Playback"),
			this._autoPlayRow,
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Auto-follow playhead:",
				this._autoFollow,
			),
			h3("Note Placement"),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Hear preview of placed notes:",
				this._enableNotePreview,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Always use fine note volume:",
				this._alwaysFineNoteVol,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Edit notes out of scale:",
				this._notesOutsideScale,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Set default scale:",
				div({ class: "selectContainer", style: `width:50%; text-align: right;` }, this._defaultScaleSelect),
			),
		)
	);

	private readonly _appearanceArea: HTMLDivElement = div({ style: "display: none; overflow-y: visible; overflow-x: hidden;" },
		div({ style: "text-align: left;" },
            h3("General"),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				'Enable preferences Dropdown:',
				this._prefsDropdown,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				'Highlight "fifth" note:',
				this._showFifth,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				'Highlight "third" note (Sandbox):',
				this._showThird,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				'Advanced Color Scheme (ModBox):',
				this._advancedColorScheme,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Flash notes when played (Dogebox2):",
				this._notesFlashWhenPlayed,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Blur background while in prompt:",
				this._frostedGlassBackground,
			),
			h3("Channel"),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable channel mute buttons:",
				this._enableChannelMuting,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable instrument copy/paste buttons:",
				this._instrumentCopyPaste,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable instrument import/export buttons:",
				this._instrumentImportExport,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Display instrument buttons at top:",
				this._instrumentButtonsAtTop,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Display previews of other channels in pattern editor:",
				this._showChannels,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable octave scroll bar:",
				this._showScrollBar,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable instrument scrollbars:",
				this._showInstrumentScrollbars,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable piano keys:",
				this._showLetters,
			),
            label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				'Instrument Settings tabs:',
				this._instSettingTabs,
			),
            label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				'Collapsible effects:',
				this._collapsibleEffects,
			),
            label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Legacy mod notes:",
				this._oldModNotes,
			),
			h3("Global"),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable global volume bar:",
				this._displayVolumeBar,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable global oscilloscope:",
				this._showOscilloscope,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Display sample loading status:",
				this._showSampleLoadingStatus,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Display site description:",
				this._showDescription,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Mobile Shortcut Buttons:",
				this._showMobileShortcuts,
			),
            h3("Themes/Layouts"),
            label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em; gap: 3px;" },
				"Theme:",
				this.themeData._themeSelect,
			),
            label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em; gap: 3px;" },
				"Font:",
				this.fontData._fontSelect,
			),
            label({ style: "display: flex; flex-direction: column; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; text-align: center; min-height: 2em; gap: 3px;" },
				"Layout:",
				this.layoutData._form,
			),
		)
	);

	private readonly _inputArea: HTMLDivElement = div({ style: "display: none; overflow-y: visible; overflow-x: hidden;" },
		div({ style: "text-align: left;" },
			h3("Note Recording"),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Always display recording button:",
				this._showRecordButton,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Snap recorded notes to rhythm:",
				this._snapRecordedNotesToRhythm,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Ignore recorded notes outside of the scale:",
				this._ignorePerformedNotesNotInScale,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Recording keyboard layout:",
				div({ class: "selectContainer", style: `width:50%; text-align: right;` }, this._keyboardLayout),
			),
			div({ style: "display: flex; margin-top: 0.5em; margin-bottom: 0.5em;" }, this._keyboardLayoutPreview),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-bottom: 0.5em; height: 2em; text-indent: 1em; text-indent: 1em;" },
				"Shortcut / Recording mode:",
				div({ class: "selectContainer", style: `width:50%; text-align: right;` }, this._keyboardMode),
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Enable MIDI performance:",
				this._enableMidi,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Record with metronome:",
				this._metronomeWhileRecording,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Count-in recording with metronome:",
				this._metronomeCountIn,
			),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Bass channel offset:",
				div({ class: "selectContainer", style: `width:50%; text-align: right;` }, this._bassOffset),
			),
			h3("Misc"),
			label({ style: "display: flex; flex-direction: row; justify-content: space-between; align-items: center; margin-top: 0.5em; margin-bottom: 0.5em; height: 2em; text-indent: 1em;" },
				"Close prompts when clicking outside of the prompt:",
				this._closePromptByClickoff,
			),
		)
	);

    private readonly _okayButton: HTMLButtonElement = button({ class: "okayButton okayButtonFloat", style: "width:45%;" }, "Okay");
    private readonly _cancelButton: HTMLButtonElement = button({ class: "cancelButton" });

	public readonly container: HTMLDivElement = div({ class: "prompt noSelection", style: "width: 400px; max-height: 500px" },
		h2("Preferences"),
		div({ style: "display: flex; flex-direction: row; align-items: center;" },
			this._tabContainer
		),
		this._fileArea,
		this._audioArea,
		this._appearanceArea,
		this._inputArea,
        div({ style: "display: flex; flex-direction: row-reverse; justify-content: space-between;" },
            this._okayButton,
        ),
        this._cancelButton,
    );

	private _mustReload: boolean = false;
	private _currentTab: string | null = window.localStorage.getItem("prefTab");

	constructor(private _doc: SongDocument) {
		this._showFifth.checked = this._doc.prefs.showFifth;
		this._showThird.checked = this._doc.prefs.showThird;
		this._advancedColorScheme.checked = this._doc.prefs.advancedColorScheme;
		this._notesFlashWhenPlayed.checked = this._doc.prefs.notesFlashWhenPlayed;
		this._frostedGlassBackground.checked = this._doc.prefs.frostedGlassBackground;
		this._showChannels.checked = this._doc.prefs.showChannels;
		this._showInstrumentScrollbars.checked = this._doc.prefs.showInstrumentScrollbars;
		this._instrumentCopyPaste.checked = this._doc.prefs.instrumentCopyPaste;
		this._instrumentImportExport.checked = this._doc.prefs.instrumentImportExport;
		this._instrumentButtonsAtTop.checked = this._doc.prefs.instrumentButtonsAtTop;
		this._showLetters.checked = this._doc.prefs.showLetters;
		this._displayVolumeBar.checked = this._doc.prefs.displayVolumeBar;
		this._showOscilloscope.checked = this._doc.prefs.showOscilloscope;
		this._showSampleLoadingStatus.checked = this._doc.prefs.showSampleLoadingStatus;
		this._showDescription.checked = this._doc.prefs.showDescription;
		this._showMobileShortcuts.checked = this._doc.prefs.displayShortcutButtons;
		this._oldModNotes.checked = this._doc.prefs.oldModNotes;
		this._collapsibleEffects.checked = this._doc.prefs.newEffectMenu;
		this._instSettingTabs.checked = this._doc.prefs.instrumentSettingsSimplifier;
		this._prefsDropdown.checked = this._doc.prefs.preferencesDropdown;

		this._autoPlay.checked = this._doc.prefs.autoPlay;
		this._autoFollow.checked = this._doc.prefs.autoFollow;
		this._enableNotePreview.checked = this._doc.prefs.enableNotePreview;
		this._notesOutsideScale.checked = this._doc.prefs.notesOutsideScale;
		this._alwaysFineNoteVol.checked = this._doc.prefs.alwaysFineNoteVol;
		this._showScrollBar.checked = this._doc.prefs.showScrollBar;
		this._enableChannelMuting.checked = this._doc.prefs.enableChannelMuting;
		this._displayBrowserUrl.checked = this._doc.prefs.displayBrowserUrl;
		this._removeWhitespace.checked = this._doc.prefs.removeWhitespace;
		this._closePromptByClickoff.checked = this._doc.prefs.closePromptByClickoff;

		this._defaultScaleSelect.selectedIndex = this._doc.prefs.defaultScale;

		this._shortenerStrategySelect.value = this._doc.prefs.shortenerStrategySelect;

        this._keyboardMode.value = this._doc.prefs.pressControlForShortcuts ? "pressControlForShortcuts" : "useCapsLockForNotes";
        this._keyboardLayout.value = this._doc.prefs.keyboardLayout;
        this._bassOffset.value = String(this._doc.prefs.bassOffset);
        this._enableMidi.checked = this._doc.prefs.enableMidi;
        this._showRecordButton.checked = this._doc.prefs.showRecordButton;
        this._snapRecordedNotesToRhythm.checked = this._doc.prefs.snapRecordedNotesToRhythm;
        this._ignorePerformedNotesNotInScale.checked = this._doc.prefs.ignorePerformedNotesNotInScale;
        this._metronomeCountIn.checked = this._doc.prefs.metronomeCountIn;
        this._metronomeWhileRecording.checked = this._doc.prefs.metronomeWhileRecording;

        setTimeout(() => this._showRecordButton.focus());

		if (isMobile) { this._autoPlayRow.setAttribute("hidden", ""); }

        this.layoutData._form.setAttribute('class', "prefPrompt");
        this.layoutData._form.style.width = "212px";
        (<any> this.layoutData._form.elements)["layout"].value = this._doc.prefs.layout

		this._renderKeyboardLayoutPreview();
		this._keyboardLayout.addEventListener("change", this._renderKeyboardLayoutPreview);
		this._bassOffset.addEventListener("change", this._renderKeyboardLayoutPreview);

		//this._themeSelect.addEventListener("change", this._previewTheme);
		//this._layoutForm.addEventListener("change", this._previewLayout);
		this._showFifth.addEventListener("change", this._previewMiscPrefs);
        this._showThird.removeEventListener("change", this._previewMiscPrefs);
		this._advancedColorScheme.removeEventListener("change", this._previewMiscPrefs);
		this._frostedGlassBackground.addEventListener("change", this._previewMiscPrefs);
		this._showChannels.addEventListener("change", this._previewMiscPrefs);
		this._showInstrumentScrollbars.addEventListener("change", this._previewMiscPrefs);
		this._instrumentCopyPaste.addEventListener("change", this._previewMiscPrefs);
		this._instrumentImportExport.addEventListener("change", this._previewMiscPrefs);
		this._instrumentButtonsAtTop.addEventListener("change", this._previewMiscPrefs);
		this._showLetters.addEventListener("change", this._previewMiscPrefs);
		this._displayVolumeBar.addEventListener("change", this._previewMiscPrefs);
		this._showOscilloscope.addEventListener("change", this._previewMiscPrefs);
		this._showSampleLoadingStatus.addEventListener("change", this._previewMiscPrefs);
		this._showDescription.addEventListener("change", this._previewMiscPrefs);
		this._showScrollBar.addEventListener("change", this._previewMiscPrefs);
		this._closePromptByClickoff.addEventListener("change", this._previewMiscPrefs);
		this._enableChannelMuting.addEventListener("change", this._previewMiscPrefs);
		this._showRecordButton.addEventListener("change", this._previewMiscPrefs);
		this._showMobileShortcuts.removeEventListener("change", this._previewMiscPrefs);
		this._oldModNotes.removeEventListener("change", this._previewMiscPrefs);
		this._collapsibleEffects.removeEventListener("change", this._previewMiscPrefs);
		this._instSettingTabs.removeEventListener("change", this._previewMiscPrefs);
		this._prefsDropdown.removeEventListener("change", this._previewMiscPrefs);

		this._fileAreaButton.addEventListener("click", this._renderFileArea);
		this._audioAreaButton.addEventListener("click", this._renderAudioArea);
		this._appearanceAreaButton.addEventListener("click", this._renderAppearanceArea);
		this._inputAreaButton.addEventListener("click", this._renderInputArea);
		this._okayButton.addEventListener("click", this._confirm);
		this._cancelButton.addEventListener("click", this._close);
		this.container.addEventListener("keydown", this._whenKeyPressed);

		if (this._currentTab == "audio") {
			this._audioAreaButton.dispatchEvent(new MouseEvent("click"));
		} else if (this._currentTab == "appearance") {
			this._appearanceAreaButton.dispatchEvent(new MouseEvent("click"));
		} else if (this._currentTab == "input") {
			this._inputAreaButton.dispatchEvent(new MouseEvent("click"));
		} else {
			this._fileAreaButton.dispatchEvent(new MouseEvent("click"));
		}
	}

	private _close = (): void => {
		if (this.themeData.lastTheme != null) {
			ColorConfig.setTheme(this.themeData.lastTheme);
		} else {
			ColorConfig.setTheme("AbyssBox Classic");
		}
		if (this.fontData.lastFont != null) {
			CustomThemeBases.setFont(this.fontData.lastFont);
		} else {
			CustomThemeBases.setFont("Roboto");
		}
		this._doc.prompt = null;
		this._doc.undo();
		if (this._mustReload) {
			// The prompt seems to get stuck if reloading is done too quickly.
			setTimeout(() => { window.location.reload(); }, 50);
		}
    }

    public cleanUp = (): void => {
        this._okayButton.removeEventListener("click", this._confirm);
        this._cancelButton.removeEventListener("click", this._close);
		this._keyboardLayout.removeEventListener("change", this._renderKeyboardLayoutPreview);
		this._bassOffset.removeEventListener("change", this._renderKeyboardLayoutPreview);

		//this._themeSelect.removeEventListener("change", this._previewTheme);
		//this._layoutForm.removeEventListener("change", this._previewLayout);
		this._showFifth.removeEventListener("change", this._previewMiscPrefs);
		this._showThird.removeEventListener("change", this._previewMiscPrefs);
		this._advancedColorScheme.removeEventListener("change", this._previewMiscPrefs);
		this._frostedGlassBackground.removeEventListener("change", this._previewMiscPrefs);
		this._showChannels.removeEventListener("change", this._previewMiscPrefs);
		this._showInstrumentScrollbars.removeEventListener("change", this._previewMiscPrefs);
		this._instrumentCopyPaste.removeEventListener("change", this._previewMiscPrefs);
		this._instrumentImportExport.removeEventListener("change", this._previewMiscPrefs);
		this._instrumentButtonsAtTop.removeEventListener("change", this._previewMiscPrefs);
		this._showLetters.removeEventListener("change", this._previewMiscPrefs);
		this._displayVolumeBar.removeEventListener("change", this._previewMiscPrefs);
		this._showOscilloscope.removeEventListener("change", this._previewMiscPrefs);
		this._showSampleLoadingStatus.removeEventListener("change", this._previewMiscPrefs);
		this._showDescription.removeEventListener("change", this._previewMiscPrefs);
		this._showScrollBar.removeEventListener("change", this._previewMiscPrefs);
		this._closePromptByClickoff.removeEventListener("change", this._previewMiscPrefs);
		this._enableChannelMuting.removeEventListener("change", this._previewMiscPrefs);
		this._showRecordButton.removeEventListener("change", this._previewMiscPrefs);
		this._showMobileShortcuts.removeEventListener("change", this._previewMiscPrefs);
		this._oldModNotes.removeEventListener("change", this._previewMiscPrefs);
		this._collapsibleEffects.removeEventListener("change", this._previewMiscPrefs);
		this._instSettingTabs.removeEventListener("change", this._previewMiscPrefs);
		this._prefsDropdown.removeEventListener("change", this._previewMiscPrefs);

		this._fileAreaButton.removeEventListener("click", this._renderFileArea);
		this._audioAreaButton.removeEventListener("click", this._renderAudioArea);
		this._appearanceAreaButton.removeEventListener("click", this._renderAppearanceArea);
		this._inputAreaButton.removeEventListener("click", this._renderInputArea);
        this.container.removeEventListener("keydown", this._whenKeyPressed);
    }

    private _whenKeyPressed = (event: KeyboardEvent): void => {
        if ((<Element>event.target).tagName != "BUTTON" && event.keyCode == 13) { // Enter key
            this._confirm();
        }
    }

    private _confirm = (): void => {
		this._doc.prefs.showFifth = this._showFifth.checked;
		this._doc.prefs.showThird = this._showThird.checked;
		this._doc.prefs.advancedColorScheme = this._advancedColorScheme.checked;
		this._doc.prefs.frostedGlassBackground = this._frostedGlassBackground.checked;
		this._doc.prefs.showChannels = this._showChannels.checked;
		this._doc.prefs.showInstrumentScrollbars = this._showInstrumentScrollbars.checked;
		this._doc.prefs.instrumentCopyPaste = this._instrumentCopyPaste.checked;
		this._doc.prefs.instrumentImportExport = this._instrumentImportExport.checked;
		this._doc.prefs.instrumentButtonsAtTop = this._instrumentButtonsAtTop.checked;
		this._doc.prefs.showLetters = this._showLetters.checked;
		this._doc.prefs.displayVolumeBar = this._displayVolumeBar.checked;
		this._doc.prefs.showOscilloscope = this._showOscilloscope.checked;
		this._doc.prefs.showSampleLoadingStatus = this._showSampleLoadingStatus.checked;
		this._doc.prefs.showDescription = this._showDescription.checked;
		this._doc.prefs.preferencesDropdown = this._prefsDropdown.checked;

		this._doc.prefs.displayShortcutButtons = this._showMobileShortcuts.checked;
		this._doc.prefs.oldModNotes = this._oldModNotes.checked;
		this._doc.prefs.newEffectMenu = this._collapsibleEffects.checked;
		this._doc.prefs.instrumentSettingsSimplifier = this._instSettingTabs.checked;

		this._doc.prefs.colorTheme = this.themeData._themeSelect.value;
		this._doc.prefs.layout = (<any> this.layoutData._form.elements)["layout"].value;
		this._doc.prefs.customFont = this.fontData._fontSelect.value;

		this._doc.prefs.autoPlay = this._autoPlay.checked;
		this._doc.prefs.autoFollow = this._autoFollow.checked;
		this._doc.prefs.enableNotePreview = this._enableNotePreview.checked;
		this._doc.prefs.notesOutsideScale = this._notesOutsideScale.checked;
		this._doc.prefs.alwaysFineNoteVol = this._alwaysFineNoteVol.checked;
		this._doc.prefs.showScrollBar = this._showScrollBar.checked;
		this._doc.prefs.enableChannelMuting = this._enableChannelMuting.checked;
		this._doc.prefs.displayBrowserUrl = this._displayBrowserUrl.checked;
		this._doc.prefs.removeWhitespace = this._removeWhitespace.checked;
		this._doc.prefs.closePromptByClickoff = this._closePromptByClickoff.checked;

		this._doc.prefs.defaultScale = this._defaultScaleSelect.selectedIndex;

		this._doc.prefs.shortenerStrategySelect = this._shortenerStrategySelect.value;

        this._doc.prefs.pressControlForShortcuts = (this._keyboardMode.value == "pressControlForShortcuts");
        this._doc.prefs.keyboardLayout = this._keyboardLayout.value;
        this._doc.prefs.bassOffset = Number(this._bassOffset.value);
        this._doc.prefs.enableMidi = this._enableMidi.checked;
        this._doc.prefs.showRecordButton = this._showRecordButton.checked;
        this._doc.prefs.snapRecordedNotesToRhythm = this._snapRecordedNotesToRhythm.checked;
        this._doc.prefs.ignorePerformedNotesNotInScale = this._ignorePerformedNotesNotInScale.checked;
        this._doc.prefs.metronomeCountIn = this._metronomeCountIn.checked;
		this._doc.prefs.metronomeWhileRecording = this._metronomeWhileRecording.checked;

		this._doc.prefs.save();
		this._close();
		Layout.setLayout(this._doc.prefs.layout);
        ColorConfig.setTheme(this._doc.prefs.colorTheme);
		CustomThemeBases.setFont(this._doc.prefs.customFont);
	}

    private _renderButtons = (area: number):void => {
		this._fileArea.style.display =                  area == 0 ? "" : "none";
        this._fileAreaButton.style.color =              area == 0 ? ColorConfig.primaryText : ColorConfig.secondaryText;
		this._fileAreaButton.style.borderBottom =       area == 0 ? "medium solid var(--link-accent)" : "";

		this._audioArea.style.display =                 area == 1 ? "" : "none";
        this._audioAreaButton.style.color =             area == 1 ? ColorConfig.primaryText : ColorConfig.secondaryText;
		this._audioAreaButton.style.borderBottom =      area == 1 ? "medium solid var(--link-accent)" : "";

		this._appearanceArea.style.display =            area == 2 ? "" : "none";
        this._appearanceAreaButton.style.color =        area == 2 ? ColorConfig.primaryText : ColorConfig.secondaryText;
		this._appearanceAreaButton.style.borderBottom = area == 2 ? "medium solid var(--link-accent)" : "";

		this._inputArea.style.display =                 area == 3 ? "" : "none";
		this._inputAreaButton.style.color =             area == 3 ? ColorConfig.primaryText : ColorConfig.secondaryText;
		this._inputAreaButton.style.borderBottom =      area == 3 ? "medium solid var(--link-accent)" : "";
    }

	private _renderFileArea = (event: Event): void => {
		event.preventDefault();
		this._renderButtons(0);
		this._currentTab = "file";
		window.localStorage.setItem("prefTab", "file");
	}

	private _renderAudioArea = (event: Event): void => {
		event.preventDefault();
		this._renderButtons(1);
		this._currentTab = "audio";
		window.localStorage.setItem("prefTab", "audio");
	}

	private _renderAppearanceArea = (event: Event): void => {
		event.preventDefault();
		this._renderButtons(2);
		this._currentTab = "layout";
		window.localStorage.setItem("prefTab", "layout");
	}

	private _renderInputArea = (event: Event): void => {
		event.preventDefault();
		this._renderButtons(3);
		this._currentTab = "input";
		window.localStorage.setItem("prefTab", "input");
	}

    private _renderKeyboardLayoutPreview = (): void => {
        while (this._keyboardLayoutPreview.firstChild) {
            this._keyboardLayoutPreview.removeChild(this._keyboardLayoutPreview.firstChild);
        }
        const rowLengths: number[] = [12, 12, 11, 10];
        const scale: ReadonlyArray<boolean> = Config.scales[this._doc.song.scale].flags;
        for (let rowIndex: number = 0; rowIndex < 4; rowIndex++) {
            const row: HTMLDivElement = div({ style: "display: flex;" });
            this._keyboardLayoutPreview.appendChild(row);
            const spacer: HTMLDivElement = div({ style: "width: " + (rowIndex * 12) + "px; height: 20px; flex-shrink: 0;" });
            row.appendChild(spacer);
            for (let colIndex: number = 0; colIndex < rowLengths[rowIndex]; colIndex++) {
                const key: HTMLDivElement = div({ style: `width: 20px; height: 20px; margin: 0 2px; box-sizing: border-box; flex-shrink: 0; display: flex; justify-content: center; align-items: center;` });
                row.appendChild(key);
                const pitch: number | null = KeyboardLayout.keyPosToPitch(this._doc, colIndex, 3 - rowIndex, this._keyboardLayout.value);
                if (pitch != null) {
                    const scalePitch: number = pitch % 12;
                    if (scale[scalePitch]) {
                        if (scalePitch == 0) {
                            key.style.background = ColorConfig.tonic;
                        } else if (scalePitch == 7 && this._doc.prefs.showFifth) {
                            key.style.background = ColorConfig.fifthNote;
                        } else {
                            key.style.background = ColorConfig.pitchBackground;
                        }
                    } else {
                        key.style.border = "2px solid " + ColorConfig.pitchBackground;
                    }

                    if (this._bassOffset.selectedIndex != 0 && pitch <= Piano.getBassCutoffPitch(this._doc)) {
                        key.style.setProperty("filter", "hue-rotate(60deg) brightness(0.5)");
                    }
                    else {
                        key.style.setProperty("filter", "");
                    }

                    const pitchNameIndex: number = (scalePitch + Config.keys[this._doc.song.key].basePitch) % Config.pitchesPerOctave;
                    key.textContent = Piano.getPitchName(pitchNameIndex, scalePitch, Math.floor(pitch / 12));
                }
            }
        }
	}

	/*private _previewTheme = (): void => {
		ColorConfig.setTheme(this._themeSelect.value);
		this._doc.prefs.customColors = "";
		//trick to trigger SongEditor.whenUpdated
		window.dispatchEvent(new Event("resize"));
	}

	private _previewLayout = (): void => {
		Layout.setLayout((<any>this._layoutForm.elements)["layout"].value);
		//trick to trigger SongEditor.whenUpdated
		window.dispatchEvent(new Event("resize"));
	}*/

	// the effects of these preferences can be seen while in the preference prompt, so we temporarily change them and force a UI update
	// an if block in SongEditor._setPrompt reverts our changes
	private _previewMiscPrefs = (): void => {
		this._doc.prefs.showFifth = this._showFifth.checked;
		this._doc.prefs.showThird = this._showThird.checked;
		this._doc.prefs.advancedColorScheme = this._advancedColorScheme.checked;
		this._doc.prefs.frostedGlassBackground = this._frostedGlassBackground.checked;
		this._doc.prefs.showChannels = this._showChannels.checked;
		this._doc.prefs.showInstrumentScrollbars = this._showInstrumentScrollbars.checked;
		this._doc.prefs.instrumentCopyPaste = this._instrumentCopyPaste.checked;
		this._doc.prefs.instrumentImportExport = this._instrumentImportExport.checked;
		this._doc.prefs.instrumentButtonsAtTop = this._instrumentButtonsAtTop.checked;
		this._doc.prefs.showLetters = this._showLetters.checked;
		this._doc.prefs.displayVolumeBar = this._displayVolumeBar.checked;
		this._doc.prefs.showOscilloscope = this._showOscilloscope.checked;
		this._doc.prefs.showSampleLoadingStatus = this._showSampleLoadingStatus.checked;
		this._doc.prefs.showDescription = this._showDescription.checked;
		this._doc.prefs.preferencesDropdown = this._prefsDropdown.checked;

		this._doc.prefs.displayShortcutButtons = this._showMobileShortcuts.checked;
		this._doc.prefs.oldModNotes = this._oldModNotes.checked;
		this._doc.prefs.newEffectMenu = this._collapsibleEffects.checked;
		this._doc.prefs.instrumentSettingsSimplifier = this._instSettingTabs.checked;
		//trick to trigger SongEditor.whenUpdated
		window.dispatchEvent(new Event("resize"));
	}

}